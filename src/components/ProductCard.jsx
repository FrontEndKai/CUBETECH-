import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useStore();
  const { showToast } = useToast();

  const isOutOfStock = product.stock <= 0 || product.status === 'Out of Stock';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    showToast(`Added ${product.name} to cart.`, 'success');
  };

  return (
    <div className="product-card">
      <div className="product-card-img-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&auto=format&fit=crop&q=80';
          }}
        />
        <span
          className={`badge product-card-badge ${
            isOutOfStock ? 'badge-out-of-stock' : 'badge-active'
          }`}
        >
          {isOutOfStock ? 'Out of Stock' : `${product.stock} in stock`}
        </span>
      </div>

      <div className="product-card-body">
        <div className="product-category-text">{product.category}</div>
        <h3 className="product-card-title">{product.name}</h3>
        <div className="product-card-price">{formatCurrency(product.price)}</div>

        <div className="product-card-actions">
          <Link
            to={`/products/${product.id}`}
            className="btn btn-secondary btn-sm"
            style={{ flex: 1 }}
          >
            <Eye size={16} /> Details
          </Link>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            style={{ flex: 1 }}
          >
            <ShoppingCart size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
