import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard.jsx';
import './Home.css';

const CATEGORIES = ['Electronics', 'Audio', 'Apparel', 'Footwear', 'Accessories'];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/products?featured=true&limit=4')
      .then(res => setFeatured(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content animate-fade-up">
            <div className="hero-eyebrow">New Arrivals — Spring 2026</div>
            <h1 className="hero-title">
              GEAR UP.<br />STAND OUT.
            </h1>
            <p className="hero-desc">
              Premium tech, apparel, and accessories built for people who refuse to blend in.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary" style={{ fontSize: 14, padding: '14px 32px' }}>
                Shop All
              </Link>
              <Link to="/shop?featured=true" className="btn btn-secondary" style={{ fontSize: 14, padding: '14px 32px' }}>
                Featured Drops
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-glow" />
            <div className="hero-stat-grid">
              {[['12K+', 'Products'], ['4.8★', 'Rating'], ['Free', 'Shipping $100+'], ['30', 'Day Returns']].map(([val, label]) => (
                <div key={label} className="hero-stat">
                  <div className="hero-stat-val">{val}</div>
                  <div className="hero-stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((cat, i) => (
              <Link key={cat} to={`/shop?category=${cat}`} className="category-card" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="category-name">{cat}</span>
                <span className="category-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/shop" className="section-link">See All →</Link>
          </div>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
              <div className="spinner" style={{ width: 32, height: 32 }} />
            </div>
          ) : (
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '0.04em', lineHeight: 1 }}>
              FREE SHIPPING<br /><span style={{ color: 'var(--accent)' }}>OVER $100</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>On all orders. No codes needed. Always.</p>
          </div>
          <Link to="/shop" className="btn btn-primary" style={{ fontSize: 14, padding: '16px 40px', flexShrink: 0 }}>
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
