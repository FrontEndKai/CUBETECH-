import React from 'react';
import { formatCurrency } from '../utils/formatters';

const SalesChart = ({ orders = [] }) => {
  const days = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });

    const dayOrders = orders.filter((o) => {
      const orderDateStr = new Date(o.orderDate).toISOString().split('T')[0];
      return orderDateStr === dateStr;
    });

    const revenue = dayOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const count = dayOrders.length;

    days.push({ dateStr, label, revenue, count });
  }

  const maxRevenue = Math.max(...days.map((d) => d.revenue), 5000);

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Weekly Revenue Analytics</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Daily sales breakdown over the last 7 days</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: 'var(--color-primary)' }}></span>
            Revenue (₱)
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height: '220px', display: 'flex', alignItems: 'flex-end', gap: '1.25rem', padding: '1rem 0', borderBottom: '1px solid var(--color-border)' }}>
        {days.map((day, idx) => {
          const heightPercent = Math.max(8, (day.revenue / maxRevenue) * 100);
          return (
            <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
                {day.revenue > 0 ? `₱${Math.round(day.revenue)}` : '₱0'}
              </div>
              <div
                style={{
                  width: '60%',
                  maxWidth: '36px',
                  height: `${heightPercent}%`,
                  backgroundColor: day.revenue > 0 ? 'var(--color-primary)' : '#cbd5e1',
                  borderRadius: '6px 6px 0 0',
                  transition: 'height 0.4s ease',
                }}
                title={`${day.label}: ${formatCurrency(day.revenue)} (${day.count} orders)`}
              />
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '0.5rem', color: 'var(--color-text-main)' }}>
                {day.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SalesChart;
