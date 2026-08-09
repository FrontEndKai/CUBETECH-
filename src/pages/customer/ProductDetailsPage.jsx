import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus, Minus, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';
import ProductGrid from '../../components/ProductGrid';
import EmptyState from '../../components/EmptyState';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container">
        <EmptyState
          title="Product Not Found"
          description="The product you are looking for does not exist or has been removed."
          actionButton={
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft size={16} /> Back to Catalog
            </Link>
          }
        />
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0 || product.status === 'Out of Stock';

  const handleDecreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQty = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    showToast(`Added ${quantity} x ${product.name} to cart.`, 'success');
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id && p.status === 'Active')
    .slice(0, 4);

  return (
    <div className="container">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary btn-sm"
        style={{ marginBottom: '2rem' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 1fr) 1fr',
          gap: '3rem',
          marginBottom: '4rem',
          alignItems: 'start',
        }}
      >
        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '420px', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&auto=format&fit=crop&q=80';
            }}
          />
        </div>

        <div>
          <div className="product-category-text" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
            {product.category}
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.2 }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
              {formatCurrency(product.price)}
            </span>
            <span
              className={`badge ${
                isOutOfStock ? 'badge-out-of-stock' : 'badge-active'
              }`}
              style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}
            >
              {isOutOfStock ? 'Out of Stock' : `Available Stock: ${product.stock}`}
            </span>
          </div>

          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, fontSize: '1rem', marginBottom: '2rem' }}>
            {product.description}
          </p>

          {!isOutOfStock && (
            <div style={{ marginBottom: '2rem' }}>
              <label className="form-label">Quantity</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div className="qty-control" style={{ height: '44px' }}>
                  <button className="qty-btn" onClick={handleDecreaseQty} disabled={quantity <= 1}>
                    <Minus size={16} />
                  </button>
                  <span className="qty-val" style={{ width: '40px', textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button className="qty-btn" onClick={handleIncreaseQty} disabled={quantity >= product.stock}>
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleAddToCart}
                  style={{ flex: 1, minWidth: '200px' }}
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>
            </div>
          )}

          {isOutOfStock && (
            <button className="btn btn-danger btn-lg btn-block" disabled style={{ marginBottom: '2rem' }}>
              Currently Out of Stock
            </button>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <Truck size={20} style={{ margin: '0 auto 0.25rem', color: 'var(--color-primary)' }} />
              <div>Fast Delivery</div>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <ShieldCheck size={20} style={{ margin: '0 auto 0.25rem', color: 'var(--color-primary)' }} />
              <div>Official Warranty</div>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <RotateCcw size={20} style={{ margin: '0 auto 0.25rem', color: 'var(--color-primary)' }} />
              <div>Easy Returns</div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section style={{ marginBottom: '4rem' }}>
          <h3 className="section-title">Related Products in {product.category}</h3>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
};

export default ProductDetailsPage;
