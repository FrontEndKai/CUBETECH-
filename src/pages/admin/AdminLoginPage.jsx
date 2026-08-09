import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

const AdminLoginPage = () => {
  const { loginAdmin, adminUser } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@honokai.com');
  const [password, setPassword] = useState('admin123');

  // If already logged in, redirect to dashboard
  if (adminUser) {
    navigate('/admin/dashboard', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter both email and password.', 'error');
      return;
    }

    const result = loginAdmin(email, password);
    if (result.success) {
      showToast('Admin login successful!', 'success');
      navigate('/admin/dashboard', { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f172a',
        padding: '1.5rem',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '420px',
          padding: '2.5rem 2rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          border: '1px solid #1e293b',
          backgroundColor: '#1e293b',
          color: '#ffffff',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              backgroundColor: 'rgba(37, 99, 235, 0.2)',
              color: '#60a5fa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
            }}
          >
            <Shield size={32} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Honokai Admin Portal
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            Sign in to manage products, categories, orders & analytics
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" style={{ color: '#cbd5e1' }}>Admin Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="email"
                className="form-control"
                style={{ paddingLeft: '2.5rem', backgroundColor: '#0f172a', borderColor: '#334155', color: '#ffffff' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@honokai.com"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label" style={{ color: '#cbd5e1' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="password"
                className="form-control"
                style={{ paddingLeft: '2.5rem', backgroundColor: '#0f172a', borderColor: '#334155', color: '#ffffff' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin123"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginBottom: '1.5rem' }}>
            Log In to Admin
          </button>
        </form>

        <div style={{ textAlign: 'center', borderTop: '1px solid #334155', paddingTop: '1.25rem' }}>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
            Demo Credentials: <strong>admin@honokai.com</strong> / <strong>admin123</strong>
          </p>
          <Link to="/" style={{ color: '#60a5fa', fontSize: '0.875rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ArrowLeft size={16} /> Back to Customer Store
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
