import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Truck, Headphones, Laptop, Briefcase, Smile, Compass, Package } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductGrid from '../../components/ProductGrid';

const HomePage = () => {
  const { products, categories } = useStore();
  const navigate = useNavigate();

  const activeProducts = products.filter((p) => p.status === 'Active');
  const featuredProducts = activeProducts.filter((p) => p.featured).slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : activeProducts.slice(0, 4);

  const getCategoryIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'electronics': return Laptop;
      case 'accessories': return Briefcase;
      case 'lifestyle': return Smile;
      case 'office': return Package;
      case 'travel': return Compass;
      default: return Zap;
    }
  };

  return (
    <div className="container">
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="hero-tag">Honokai Collection 2026</span>
              <h1 className="hero-title">Simple Products. Better Everyday.</h1>
              <p className="hero-subtitle">
                Discover curated lifestyle products, ergonomic desk setups, and premium everyday gear built to elevate your daily routine.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-primary btn-lg">
                  Shop Catalog <ArrowRight size={18} />
                </Link>
                <Link to="/products?category=Electronics" className="btn btn-secondary btn-lg" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.2)' }}>
                  View Electronics
                </Link>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                alt="Honokai Premium Gear"
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Truck size={22} />
          </div>
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>Fast Nationwide Delivery</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Quick & safe doorstep shipping</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={22} />
          </div>
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>Quality Guaranteed</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Handpicked authentic products</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Headphones size={22} />
          </div>
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>24/7 Dedicated Support</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>We are always here to assist you</p>
          </div>
        </div>
      </section>

      <section className="category-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Shop by Category</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem' }}>Browse items tailored to your lifestyle</p>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">
            View All Categories
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.name);
            return (
              <div
                key={cat.id}
                className="category-card"
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)}
              >
                <div className="category-icon">
                  <Icon size={24} />
                </div>
                <h3 className="category-name">{cat.name}</h3>
                <p className="category-desc">{cat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Featured Products</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem' }}>Our top recommendations for your workspace & daily life</p>
          </div>
          <Link to="/products" className="btn btn-primary btn-sm">
            Browse All ({activeProducts.length}) <ArrowRight size={16} />
          </Link>
        </div>

        <ProductGrid products={displayProducts} />
      </section>
    </div>
  );
};

export default HomePage;
