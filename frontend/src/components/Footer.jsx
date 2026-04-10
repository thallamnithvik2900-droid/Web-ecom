import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '48px 0 32px',
      marginTop: '80px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent)', letterSpacing: '0.12em', marginBottom: 12 }}>VOLT</div>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.7 }}>Premium gear for people who move fast and live bold.</p>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 16 }}>Shop</div>
            {['Electronics', 'Audio', 'Apparel', 'Footwear', 'Accessories'].map(c => (
              <div key={c} style={{ marginBottom: 8 }}>
                <Link to={`/shop?category=${c}`} style={{ color: 'var(--text-muted)', fontSize: 13, transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>{c}</Link>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 16 }}>Account</div>
            {[['Sign In', '/login'], ['Create Account', '/register'], ['My Orders', '/orders']].map(([label, path]) => (
              <div key={label} style={{ marginBottom: 8 }}>
                <Link to={path} style={{ color: 'var(--text-muted)', fontSize: 13 }}>{label}</Link>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 16 }}>Info</div>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 8 }}>Free shipping on orders over $100.</p>
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>30-day returns. No questions asked.</p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>© 2026 VOLT Store. All rights reserved.</span>
          <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>Built with React + Express + MongoDB</span>
        </div>
      </div>
    </footer>
  );
}
