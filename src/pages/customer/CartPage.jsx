import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import CartItem from '../../components/CartItem';
import OrderSummary from '../../components/OrderSummary';
import EmptyState from '../../components/EmptyState';

const CartPage = () => {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useStore();
  const navigate = useNavigate();

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container">
        <EmptyState
          icon={ShoppingCart}
          title="Your Shopping Cart is Empty"
          description="Looks like you haven't added any items to your cart yet. Explore our lifestyle and electronics collection!"
          actionButton={
            <Link to="/products" className="btn btn-primary btn-lg">
              Start Shopping
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-subtitle">
            You have {cartItemCount} item{cartItemCount !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={clearCart}>
          <Trash2 size={16} /> Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateCartQuantity}
              onRemove={removeFromCart}
            />
          ))}

          <div style={{ marginTop: '1rem' }}>
            <Link to="/products" className="btn btn-secondary">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>

        <div>
          <OrderSummary
            subtotal={subtotal}
            cartItemCount={cartItemCount}
            onProceed={() => navigate('/checkout')}
            buttonText="Proceed to Checkout"
          />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
