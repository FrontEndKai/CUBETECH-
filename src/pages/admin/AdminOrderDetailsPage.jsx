import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, MapPin, CreditCard, Calendar, Package, Printer } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState';

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Preparing', 'Shipped', 'Completed', 'Cancelled'];

const AdminOrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useStore();
  const { showToast } = useToast();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <EmptyState
        title="Order Not Found"
        description="The order ID you requested does not exist."
        actionButton={
          <Link to="/admin/orders" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Orders
          </Link>
        }
      />
    );
  }

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    updateOrderStatus(order.id, newStatus);
    showToast(`Order status updated to ${newStatus}.`, 'success');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/admin/orders')}>
          <ArrowLeft size={16} /> Back to Orders List
        </button>

        <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
          <Printer size={16} /> Print Invoice
        </button>
      </div>

      {/* Main Order Card */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block' }}>Order Reference</span>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary)' }}>{order.id}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text-muted)' }}>Status:</span>
            <select
              className={`form-control badge badge-${order.status.toLowerCase().replace(/\s+/g, '-')}`}
              style={{ padding: '0.4rem 1rem', fontSize: '0.9rem', border: 'none', cursor: 'pointer' }}
              value={order.status}
              onChange={handleStatusChange}
            >
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st} style={{ backgroundColor: '#ffffff', color: '#0f172a' }}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Customer & Shipping Summary Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.75rem' }}>
              <User size={18} /> Customer Info
            </div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{order.customerName}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{order.customerEmail}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Phone: {order.customerPhone}</div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.75rem' }}>
              <MapPin size={18} /> Delivery Address
            </div>
            <div style={{ fontSize: '0.925rem', lineHeight: 1.4, color: 'var(--color-text-main)' }}>
              {order.deliveryAddress}
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.75rem' }}>
              <CreditCard size={18} /> Payment & Date
            </div>
            <div style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>
              Method: <strong>{order.paymentMethod}</strong>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              Date: {formatDate(order.orderDate)}
            </div>
          </div>
        </div>

        {/* Order Items Table */}
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Ordered Products</h3>
        <div className="table-responsive" style={{ marginBottom: '1.5rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Quantity</th>
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '6px' }}
                      />
                      <span style={{ fontWeight: 600 }}>{item.name}</span>
                    </div>
                  </td>
                  <td>{formatCurrency(item.price)}</td>
                  <td>{item.quantity} pcs</td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Order Notes & Summary */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: 1, minWidth: '240px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.35rem' }}>Customer Order Notes</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', backgroundColor: '#f8fafc', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
              {order.orderNotes || 'No special order notes specified.'}
            </p>
          </div>

          <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal || order.totalAmount)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
              <span>Shipping</span>
              <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>FREE</span>
            </div>
            <hr style={{ borderColor: 'var(--color-border)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800 }}>
              <span>Grand Total</span>
              <span style={{ color: 'var(--color-primary)' }}>{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetailsPage;
