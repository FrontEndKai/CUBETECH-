import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initializeStorage,
  getProducts,
  saveProducts,
  getCategories,
  saveCategories,
  getOrders,
  saveOrders,
  getCustomers,
  saveCustomers,
  getCart,
  saveCart,
  getAdminAuth,
  saveAdminAuth,
  clearAdminAuth,
} from '../services/storageService';
import { generateOrderId } from '../utils/formatters';

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeStorage();
    setProducts(getProducts());
    setCategories(getCategories());
    setOrders(getOrders());
    setCustomers(getCustomers());
    setCart(getCart());
    setAdminUser(getAdminAuth());
    setLoading(false);
  }, []);

  const addToCart = (product, quantity = 1) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    let newCart;

    if (existingIndex > -1) {
      const currentQty = cart[existingIndex].quantity;
      const updatedQty = Math.min(currentQty + quantity, product.stock);
      newCart = cart.map((item, index) =>
        index === existingIndex ? { ...item, quantity: updatedQty } : item
      );
    } else {
      const initialQty = Math.min(quantity, product.stock);
      newCart = [
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          stock: product.stock,
          quantity: initialQty,
        },
      ];
    }

    setCart(newCart);
    saveCart(newCart);
  };

  const updateCartQuantity = (productId, delta) => {
    const newCart = cart
      .map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          const targetProduct = products.find((p) => p.id === productId);
          const maxStock = targetProduct ? targetProduct.stock : item.stock;
          return { ...item, quantity: Math.min(newQty, maxStock) };
        }
        return item;
      })
      .filter(Boolean);

    setCart(newCart);
    saveCart(newCart);
  };

  const removeFromCart = (productId) => {
    const newCart = cart.filter((item) => item.id !== productId);
    setCart(newCart);
    saveCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
    saveCart([]);
  };

  const placeOrder = (checkoutDetails) => {
    const orderId = generateOrderId();
    const orderDate = new Date().toISOString();

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalAmount = subtotal;

    const newOrder = {
      id: orderId,
      customerName: checkoutDetails.customerName,
      customerEmail: checkoutDetails.customerEmail,
      customerPhone: checkoutDetails.customerPhone,
      deliveryAddress: checkoutDetails.deliveryAddress,
      paymentMethod: checkoutDetails.paymentMethod,
      orderNotes: checkoutDetails.orderNotes || '',
      orderDate,
      status: 'Pending',
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal,
      totalAmount,
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveOrders(updatedOrders);

    const updatedProducts = products.map((prod) => {
      const cartItem = cart.find((item) => item.id === prod.id);
      if (cartItem) {
        const remainingStock = Math.max(0, prod.stock - cartItem.quantity);
        return {
          ...prod,
          stock: remainingStock,
          status: remainingStock === 0 ? 'Out of Stock' : prod.status,
        };
      }
      return prod;
    });

    setProducts(updatedProducts);
    saveProducts(updatedProducts);

    const existingCustomerIndex = customers.findIndex(
      (c) => c.email.toLowerCase() === checkoutDetails.customerEmail.toLowerCase()
    );

    let updatedCustomers;
    if (existingCustomerIndex > -1) {
      updatedCustomers = customers.map((cust, idx) =>
        idx === existingCustomerIndex
          ? {
              ...cust,
              name: checkoutDetails.customerName,
              phone: checkoutDetails.customerPhone,
              orderCount: cust.orderCount + 1,
              totalSpent: cust.totalSpent + totalAmount,
            }
          : cust
      );
    } else {
      updatedCustomers = [
        ...customers,
        {
          id: `cust-${Date.now()}`,
          name: checkoutDetails.customerName,
          email: checkoutDetails.customerEmail,
          phone: checkoutDetails.customerPhone,
          orderCount: 1,
          totalSpent: totalAmount,
          status: 'Active',
        },
      ];
    }

    setCustomers(updatedCustomers);
    saveCustomers(updatedCustomers);

    clearCart();

    return newOrder;
  };

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `prod-${Date.now()}`,
      price: Number(productData.price),
      stock: Number(productData.stock),
      featured: productData.featured || false,
    };
    const updatedProducts = [newProduct, ...products];
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    return newProduct;
  };

  const updateProduct = (productId, productData) => {
    const updatedProducts = products.map((p) =>
      p.id === productId
        ? {
            ...p,
            ...productData,
            price: Number(productData.price),
            stock: Number(productData.stock),
          }
        : p
    );
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  const deleteProduct = (productId) => {
    const updatedProducts = products.filter((p) => p.id !== productId);
    setProducts(updatedProducts);
    saveProducts(updatedProducts);

    removeFromCart(productId);
  };

  const addCategory = (categoryData) => {
    const newCategory = {
      ...categoryData,
      id: `cat-${Date.now()}`,
    };
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    saveCategories(updatedCategories);
    return newCategory;
  };

  const updateCategory = (categoryId, categoryData) => {
    const targetCategory = categories.find((c) => c.id === categoryId);
    const oldName = targetCategory ? targetCategory.name : '';

    const updatedCategories = categories.map((c) =>
      c.id === categoryId ? { ...c, ...categoryData } : c
    );

    let updatedProducts = products;
    if (oldName && categoryData.name && oldName !== categoryData.name) {
      updatedProducts = products.map((p) =>
        p.category === oldName ? { ...p, category: categoryData.name } : p
      );
      setProducts(updatedProducts);
      saveProducts(updatedProducts);
    }

    setCategories(updatedCategories);
    saveCategories(updatedCategories);
  };

  const deleteCategory = (categoryId) => {
    const targetCategory = categories.find((c) => c.id === categoryId);
    if (!targetCategory) return { success: false, message: 'Category not found.' };

    const assignedProductsCount = products.filter(
      (p) => p.category.toLowerCase() === targetCategory.name.toLowerCase()
    ).length;

    if (assignedProductsCount > 0) {
      return {
        success: false,
        message: `This category cannot be deleted because it is currently assigned to ${assignedProductsCount} product(s).`,
      };
    }

    const updatedCategories = categories.filter((c) => c.id !== categoryId);
    setCategories(updatedCategories);
    saveCategories(updatedCategories);

    return { success: true, message: 'Category deleted successfully.' };
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((o) =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
  };

  const loginAdmin = (email, password) => {
    if (email === 'admin@honokai.com' && password === 'admin123') {
      const user = { email, role: 'administrator', name: 'Honokai Admin' };
      setAdminUser(user);
      saveAdminAuth(user);
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    clearAdminAuth();
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        orders,
        customers,
        cart,
        adminUser,
        loading,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        updateOrderStatus,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
