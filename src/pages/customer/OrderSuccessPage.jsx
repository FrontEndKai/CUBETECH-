import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Truck, Calendar, MapPin, CreditCard } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';

const OrderSuccessPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem', marginBottom: '2rem' }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: 'var(--color-success-bg)',
            color: 'var(--color-success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <CheckCircle2 size={44} />
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>
          Order Successfully Placed!
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          Thank you for shopping with Honokai. Your order has been recorded in the system.
        </p>

        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#f1f5f9',
            padding: '0.75rem 1.5rem',
            borderRadius: 'var(--radius-pill)',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--color-primary)',
            marginBottom: '2rem',
          }}
        >
          Order Number: {order.id}
        </div>

        {/* Order Details Grid */}
        <div
          style={{
            textAlign: 'left',
            backgroundColor: '#f8fafc',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            padding: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            Order Summary
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Customer Name</span>
              <strong style={{ fontSize: '0.95rem' }}>{order.customerName}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Email & Contact</span>
              <strong>{order.customerEmail} ({order.customerPhone})</strong>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Order Date</span>
              <strong>{formatDate(order.orderDate)}</strong>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Delivery Address</span>
            <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>{order.deliveryAddress}</div>
          </div>

          {/* Purchased Items List */}
          <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Purchased Items</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {order.items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#ffffff',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '6px' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {item.quantity} x {formatCurrency(item.price)}
                    </div>
                  </div>
                </div>
                <div style={{ fontWeight: 700 }}>{formatCurrency(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 800, borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <span>Total Paid</span>
            <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>

        <Link to="/products" className="btn btn-primary btn-lg">
          <ShoppingBag size={20} /> Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
