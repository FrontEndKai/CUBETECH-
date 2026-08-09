import React from 'react';
import { formatCurrency } from '../utils/formatters';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const OrderSummary = ({ subtotal, cartItemCount, onProceed, buttonText = 'Proceed to Checkout', isCheckout = false }) => {
  return (
    <div className="card">
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>Order Summary</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
          <span>Items ({cartItemCount})</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
          <span>Shipping</span>
          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>FREE</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '0.35rem 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.15rem' }}>
          <span>Total Amount</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
      </div>

      {onProceed && (
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={onProceed}
          disabled={cartItemCount === 0}
        >
          {buttonText} <ArrowRight size={18} />
        </button>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginTop: '1.25rem', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
        <ShieldCheck size={16} /> Secure Local Checkout Guaranteed
      </div>
    </div>
  );
};

export default OrderSummary;
