import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin, Globe, Share2, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingBag size={24} style={{ color: 'var(--color-primary)' }} />
              HONOKAI
            </div>
            <p className="footer-text">
              Simple Products. Better Everyday. Honokai brings you curated lifestyle, office, and audio essentials designed for modern living.
            </p>
            <div style={{ display: 'flex', gap: '1rem', color: '#94a3b8' }}>
              <Globe size={18} style={{ cursor: 'pointer' }} title="Website" />
              <Share2 size={18} style={{ cursor: 'pointer' }} title="Share" />
              <MessageSquare size={18} style={{ cursor: 'pointer' }} title="Contact" />
            </div>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/products" className="footer-link">All Products</Link></li>
              <li><Link to="/cart" className="footer-link">Shopping Cart</Link></li>
              <li><Link to="/admin/login" className="footer-link">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/products?category=Electronics" className="footer-link">Electronics</Link></li>
              <li><Link to="/products?category=Accessories" className="footer-link">Accessories</Link></li>
              <li><Link to="/products?category=Office" className="footer-link">Office Setup</Link></li>
              <li><Link to="/products?category=Lifestyle" className="footer-link">Lifestyle</Link></li>
              <li><Link to="/products?category=Travel" className="footer-link">Travel Gear</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} /> support@honokai.com
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} /> +63 (2) 8123 4567
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} /> Metro Manila, Philippines
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Honokai Store. Built for CubeTech Intern Assessment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
