import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import './Cart.css';

export default function Cart() {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 40, letterSpacing: '0.04em', marginBottom: 12 }}>YOUR CART IS EMPTY</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Time to fill it up with something bold.</p>
        <Link to="/shop" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) { navigate('/login?redirect=/checkout'); return; }
    navigate('/checkout');
  };

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Your Cart <span className="cart-item-count">({items.length} {items.length === 1 ? 'item' : 'items'})</span></h1>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.product} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${item.price}</div>
                </div>
                <div className="qty-control" style={{ height: 40 }}>
                  <button onClick={() => updateQty(item.product, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.product, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                <button className="cart-remove" onClick={() => removeItem(item.product)}>✕</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? 'var(--green)' : 'var(--text)' }}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {subtotal <= 100 && (
              <div className="free-shipping-hint">
                Add ${(100 - subtotal).toFixed(2)} more for free shipping
              </div>
            )}
            <div className="summary-divider" />
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 24, fontSize: 14 }} onClick={handleCheckout}>
              {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
            </button>
            <Link to="/shop" style={{ display: 'block', textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
