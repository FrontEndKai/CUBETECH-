import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
} from '../data/initialData';

const KEYS = {
  PRODUCTS: 'honokai_products',
  CATEGORIES: 'honokai_categories',
  ORDERS: 'honokai_orders',
  CUSTOMERS: 'honokai_customers',
  CART: 'honokai_cart',
  ADMIN_AUTH: 'honokai_admin_auth',
};

const getItem = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    return fallback;
  }
};

const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
  }
};

export const initializeStorage = () => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    setItem(KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    setItem(KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    setItem(KEYS.ORDERS, INITIAL_ORDERS);
  }
  if (!localStorage.getItem(KEYS.CUSTOMERS)) {
    setItem(KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
  }
  if (!localStorage.getItem(KEYS.CART)) {
    setItem(KEYS.CART, []);
  }
};

export const getProducts = () => getItem(KEYS.PRODUCTS, INITIAL_PRODUCTS);
export const saveProducts = (products) => setItem(KEYS.PRODUCTS, products);

export const getCategories = () => getItem(KEYS.CATEGORIES, INITIAL_CATEGORIES);
export const saveCategories = (categories) => setItem(KEYS.CATEGORIES, categories);

export const getOrders = () => getItem(KEYS.ORDERS, INITIAL_ORDERS);
export const saveOrders = (orders) => setItem(KEYS.ORDERS, orders);

export const getCustomers = () => getItem(KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
export const saveCustomers = (customers) => setItem(KEYS.CUSTOMERS, customers);

export const getCart = () => getItem(KEYS.CART, []);
export const saveCart = (cart) => setItem(KEYS.CART, cart);

export const getAdminAuth = () => getItem(KEYS.ADMIN_AUTH, null);
export const saveAdminAuth = (authData) => setItem(KEYS.ADMIN_AUTH, authData);
export const clearAdminAuth = () => localStorage.removeItem(KEYS.ADMIN_AUTH);

export const resetToDefaults = () => {
  setItem(KEYS.PRODUCTS, INITIAL_PRODUCTS);
  setItem(KEYS.CATEGORIES, INITIAL_CATEGORIES);
  setItem(KEYS.ORDERS, INITIAL_ORDERS);
  setItem(KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
  setItem(KEYS.CART, []);
};
