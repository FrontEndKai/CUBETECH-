import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item-row">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-img"
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&auto=format&fit=crop&q=80';
        }}
      />

      <div className="cart-item-info">
        <h4 className="cart-item-title">{item.name}</h4>
        <div className="cart-item-price">{formatCurrency(item.price)} each</div>
      </div>

      <div className="qty-control">
        <button
          className="qty-btn"
          onClick={() => onUpdateQuantity(item.id, -1)}
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span className="qty-val">{item.quantity}</span>
        <button
          className="qty-btn"
          onClick={() => onUpdateQuantity(item.id, 1)}
          disabled={item.quantity >= item.stock}
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>

      <div style={{ fontWeight: 700, minWidth: '90px', textAlign: 'right' }}>
        {formatCurrency(item.price * item.quantity)}
      </div>

      <button
        onClick={() => onRemove(item.id)}
        style={{ color: 'var(--color-danger)', padding: '0.4rem', borderRadius: '4px' }}
        title="Remove item"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
