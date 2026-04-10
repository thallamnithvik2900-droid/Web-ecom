import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import './Checkout.css';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ street: '', city: '', state: '', zip: '', country: 'US' });

  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.street || !form.city || !form.state || !form.zip) {
      toast('Please fill in all address fields', 'error');
      return;
    }
    setLoading(true);
    try {
      const orderItems = items.map(i => ({ product: i.product, quantity: i.quantity }));
      const res = await axios.post('/api/orders', {
        items: orderItems,
        shippingAddress: form,
        paymentMethod: 'card',
      });
      clearCart();
      toast('Order placed successfully! 🎉', 'success');
      navigate(`/orders`);
    } catch (err) {
      toast(err.response?.data?.message || 'Order failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>
        <div className="checkout-grid">
          <div>
            <div className="checkout-section">
              <h2 className="checkout-section-title">Shipping Address</h2>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Street Address</label>
                  <input name="street" value={form.street} onChange={handleChange} placeholder="123 Main Street" />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input name="state" value={form.state} onChange={handleChange} placeholder="NY" />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input name="country" value={form.country} onChange={handleChange} placeholder="US" />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <h2 className="checkout-section-title">Payment</h2>
              <div className="payment-mock">
                <div className="payment-card">
                  <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Demo Mode</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: '0.1em' }}>•••• •••• •••• 4242</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
                    <span>CARDHOLDER</span><span>12/28</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 12 }}>This is a demo store. No real payment is processed.</p>
              </div>
            </div>
          </div>

          <div className="checkout-summary">
            <h2 className="checkout-section-title">Order Summary</h2>
            <div className="checkout-items">
              {items.map(item => (
                <div key={item.product} className="checkout-item">
                  <img src={item.image} alt={item.name} />
                  <div className="checkout-item-info">
                    <div className="checkout-item-name">{item.name}</div>
                    <div className="checkout-item-qty">Qty: {item.quantity}</div>
                  </div>
                  <div className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span style={{ color: shipping === 0 ? 'var(--green)' : undefined }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="summary-divider" />
            <div className="summary-row summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 24, fontSize: 14 }} onClick={handleSubmit} disabled={loading}>
              {loading ? <span className="spinner" /> : `Place Order — $${total.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
