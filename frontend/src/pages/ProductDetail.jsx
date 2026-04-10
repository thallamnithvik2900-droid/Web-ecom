import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/shop'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 120 }}>
      <div className="spinner" style={{ width: 36, height: 36 }} />
    </div>
  );

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAdd = () => {
    addItem(product, qty);
    toast(`${product.name} added to cart`, 'success');
  };

  return (
    <div className="product-detail">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <div className="detail-grid">
          <div className="detail-image-wrap">
            <img src={product.image} alt={product.name} />
            {discount && <span className="badge badge-accent detail-badge">-{discount}% OFF</span>}
          </div>

          <div className="detail-info animate-fade-up">
            <div className="detail-brand">{product.brand}</div>
            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
              <span className="rating-num">{product.rating.toFixed(1)}</span>
              <span className="rating-reviews">({product.reviews} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="detail-price-current">${product.price}</span>
              {product.originalPrice && (
                <span className="detail-price-original">${product.originalPrice}</span>
              )}
              {discount && <span className="badge badge-accent">Save {discount}%</span>}
            </div>

            <p className="detail-desc">{product.description}</p>

            <div className="detail-meta">
              <div className="meta-item">
                <span className="meta-label">Category</span>
                <span className="meta-value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Availability</span>
                <span className="meta-value" style={{ color: product.stock > 0 ? 'var(--green)' : 'var(--red)' }}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>
              {product.tags?.length > 0 && (
                <div className="meta-item">
                  <span className="meta-label">Tags</span>
                  <div className="tag-list">
                    {product.tags.map(t => (
                      <span key={t} className="badge badge-muted">{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="detail-actions">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: 'center', fontSize: 14 }}
                onClick={handleAdd}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            <div className="detail-perks">
              {[
                ['🚚', 'Free shipping on orders over $100'],
                ['↩', '30-day hassle-free returns'],
                ['🔒', 'Secure checkout, always'],
              ].map(([icon, text]) => (
                <div key={text} className="perk">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
