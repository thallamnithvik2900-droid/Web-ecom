import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import './Orders.css';

const STATUS_COLOR = {
  pending: '#888',
  confirmed: 'var(--accent)',
  shipped: '#60b4ff',
  delivered: 'var(--green)',
  cancelled: 'var(--red)',
};

export default function Orders() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { navigate('/login'); return; }
    if (user) {
      axios.get('/api/orders/my')
        .then(res => setOrders(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user, authLoading]);

  if (loading || authLoading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 120 }}>
      <div className="spinner" style={{ width: 36, height: 36 }} />
    </div>
  );

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
            <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>No orders yet</div>
            <div style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Your order history will appear here.</div>
            <button className="btn btn-primary" onClick={() => navigate('/shop')}>Start Shopping</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <div className="order-id">Order #{order._id.slice(-8).toUpperCase()}</div>
                    <div className="order-date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span className="order-total">${order.total.toFixed(2)}</span>
                    <span className="order-status" style={{ color: STATUS_COLOR[order.status] }}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
                <div className="order-items">
                  {order.items.map((item, i) => (
                    <div key={i} className="order-item">
                      <img src={item.image} alt={item.name} />
                      <div className="order-item-info">
                        <div className="order-item-name">{item.name}</div>
                        <div className="order-item-meta">
                          Qty {item.quantity} · ${item.price} each
                        </div>
                      </div>
                      <div className="order-item-total">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <div className="order-address">
                    <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>Shipped to: </span>
                    {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                  </div>
                  <div className="order-shipping-info">
                    {order.shipping === 0
                      ? <span style={{ color: 'var(--green)', fontSize: 12 }}>Free shipping</span>
                      : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Shipping: ${order.shipping?.toFixed(2)}</span>
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
