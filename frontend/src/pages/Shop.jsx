import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard.jsx';
import './Shop.css';

const CATEGORIES = ['All', 'Electronics', 'Audio', 'Apparel', 'Footwear', 'Accessories'];
const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search') || '';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ sort, page, limit: 12 });
    if (category !== 'All') params.set('category', category);
    if (search) params.set('search', search);

    axios.get(`/api/products?${params}`)
      .then(res => {
        setProducts(res.data.products);
        setTotal(res.data.total);
        setPages(res.data.pages);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, sort, search, page]);

  const setParam = (key, value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    setSearchParams(p);
    setPage(1);
  };

  return (
    <div className="shop-page">
      <div className="container">
        {/* Header */}
        <div className="shop-header">
          <h1 className="shop-title">
            {category === 'All' ? 'All Products' : category}
            <span className="shop-count">{total} items</span>
          </h1>
          <div className="shop-controls">
            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
              defaultValue={search}
              onKeyDown={e => e.key === 'Enter' && setParam('search', e.target.value)}
            />
            <select
              className="sort-select"
              value={sort}
              onChange={e => setParam('sort', e.target.value)}
            >
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>

        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="filter-section">
              <div className="filter-label">Categories</div>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setParam('category', cat === 'All' ? '' : cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Grid */}
          <div className="shop-main">
            {loading ? (
              <div className="shop-loading">
                <div className="spinner" style={{ width: 32, height: 32 }} />
              </div>
            ) : products.length === 0 ? (
              <div className="shop-empty">
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>No products found</div>
                <div style={{ color: 'var(--text-muted)' }}>Try adjusting your filters</div>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
                {pages > 1 && (
                  <div className="pagination">
                    {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        className={`page-btn ${p === page ? 'active' : ''}`}
                        onClick={() => setPage(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
