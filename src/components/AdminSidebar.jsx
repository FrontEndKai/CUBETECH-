import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  LogOut,
  Store,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logoutAdmin } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="admin-brand">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
          <ShoppingBag style={{ color: 'var(--color-primary)' }} />
          HONOKAI <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8' }}>ADMIN</span>
        </div>
        <button onClick={onClose} className="mobile-toggle" style={{ color: '#ffffff' }}>
          <X size={20} />
        </button>
      </div>

      <nav className="admin-nav">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          onClick={onClose}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          onClick={onClose}
        >
          <Package size={20} />
          Products
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          onClick={onClose}
        >
          <FolderTree size={20} />
          Categories
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          onClick={onClose}
        >
          <ShoppingBag size={20} />
          Orders
        </NavLink>

        <NavLink
          to="/admin/customers"
          className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          onClick={onClose}
        >
          <Users size={20} />
          Customers
        </NavLink>

        <hr style={{ borderColor: '#1e293b', margin: '1rem 0' }} />

        <NavLink to="/" className="admin-nav-item" onClick={onClose}>
          <Store size={20} />
          Back to Store
        </NavLink>

        <button className="admin-nav-item" onClick={handleLogout} style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}>
          <LogOut size={20} />
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
