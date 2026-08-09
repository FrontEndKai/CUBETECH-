import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const AdminHeader = ({ title, toggleSidebar }) => {
  const { adminUser } = useStore();

  return (
    <header className="admin-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          className="mobile-toggle"
          onClick={toggleSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--color-text-main)' }}>
          {title}
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ position: 'relative', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
          <Bell size={20} />
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 8,
              height: 8,
              backgroundColor: 'var(--color-primary)',
              borderRadius: '50%',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
            }}
          >
            <User size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.2 }}>
              {adminUser ? adminUser.name : 'Administrator'}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
              {adminUser ? adminUser.email : 'admin@honokai.com'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
