import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import OrderSummary from '../../components/OrderSummary';
import { ArrowLeft, CreditCard, Banknote, Wallet } from 'lucide-react';

const CheckoutPage = () => {
  const { cart, placeOrder } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
    paymentMethod: 'Cash on Delivery',
    orderNotes: '',
  });

  const [errors, setErrors] = useState({});

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const validate = () => {
    const errs = {};
    if (!formData.customerName.trim()) {
      errs.customerName = 'Full Name is required.';
    }
    if (!formData.customerEmail.trim()) {
      errs.customerEmail = 'Email Address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      errs.customerEmail = 'Please enter a valid email address.';
    }
    if (!formData.customerPhone.trim()) {
      errs.customerPhone = 'Contact Number is required.';
    } else if (formData.customerPhone.trim().length < 7) {
      errs.customerPhone = 'Contact Number is too short.';
    }
    if (!formData.deliveryAddress.trim()) {
      errs.deliveryAddress = 'Delivery Address is required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the form errors before submitting.', 'error');
      return;
    }

    try {
      const order = placeOrder(formData);
      showToast('Order successfully placed!', 'success');
      navigate('/order-success', { state: { order } });
    } catch (error) {
      showToast('Failed to place order. Please try again.', 'error');
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <Link to="/cart" className="btn btn-secondary btn-sm" style={{ marginBottom: '1rem' }}>
          <ArrowLeft size={16} /> Return to Cart
        </Link>
        <h1 className="page-title">Checkout Details</h1>
        <p className="page-subtitle">Please complete your shipping and payment information</p>
      </div>

      <form onSubmit={handleSubmit} className="checkout-layout">
        <div className="card">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
            Customer Information
          </h3>

          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="customerName"
              className={`form-control ${errors.customerName ? 'is-invalid' : ''}`}
              placeholder="e.g. Juan Dela Cruz"
              value={formData.customerName}
              onChange={handleChange}
            />
            {errors.customerName && <div className="invalid-feedback">{errors.customerName}</div>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                name="customerEmail"
                className={`form-control ${errors.customerEmail ? 'is-invalid' : ''}`}
                placeholder="juan@example.com"
                value={formData.customerEmail}
                onChange={handleChange}
              />
              {errors.customerEmail && <div className="invalid-feedback">{errors.customerEmail}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Contact Number *</label>
              <input
                type="text"
                name="customerPhone"
                className={`form-control ${errors.customerPhone ? 'is-invalid' : ''}`}
                placeholder="0917 123 4567"
                value={formData.customerPhone}
                onChange={handleChange}
              />
              {errors.customerPhone && <div className="invalid-feedback">{errors.customerPhone}</div>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Complete Delivery Address *</label>
            <textarea
              name="deliveryAddress"
              rows={3}
              className={`form-control ${errors.deliveryAddress ? 'is-invalid' : ''}`}
              placeholder="House #, Street, Barangay, City, Province, Postal Code"
              value={formData.deliveryAddress}
              onChange={handleChange}
            />
            {errors.deliveryAddress && <div className="invalid-feedback">{errors.deliveryAddress}</div>}
          </div>

          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '2rem 0 1.25rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
            Payment Method
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
            {[
              { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: Banknote },
              { id: 'E-Wallet', label: 'E-Wallet (GCash/PayMaya)', icon: Wallet },
              { id: 'Bank Transfer', label: 'Bank Transfer', icon: CreditCard },
            ].map((method) => {
              const Icon = method.icon;
              const isSelected = formData.paymentMethod === method.id;
              return (
                <div
                  key={method.id}
                  onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: method.id }))}
                  style={{
                    border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--color-surface)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem 0.75rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <Icon size={24} style={{ color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)', margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{method.label}</div>
                </div>
              );
            })}
          </div>

          <div className="form-group">
            <label className="form-label">Order Notes (Optional)</label>
            <input
              type="text"
              name="orderNotes"
              className="form-control"
              placeholder="Special instructions for delivery (e.g. Leave at guard house)"
              value={formData.orderNotes}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <OrderSummary
            subtotal={subtotal}
            cartItemCount={cartItemCount}
            onProceed={handleSubmit}
            buttonText="Place Order Now"
            isCheckout={true}
          />
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
