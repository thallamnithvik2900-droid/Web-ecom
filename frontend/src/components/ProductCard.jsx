import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [liked, setLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product);
    setAddedToCart(true);
    toast(`${product.name} added to cart`, 'success');
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleLike = (e) => {
    e.preventDefault();
    setLiked(!liked);
    if (!liked) {
      toast('Added to wishlist', 'success');
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="product-card-overlay" />
        {discount && <span className="badge badge-accent product-badge discount-badge">-{discount}%</span>}
        {product.featured && <span className="badge badge-accent product-badge featured-badge">FEATURED</span>}
        {product.stock === 0 && <span className="badge badge-red product-badge stock-badge">Out of Stock</span>}
        {product.stock > 0 && product.stock <= 10 && <span className="badge badge-muted product-badge limit-badge">Only {product.stock} left</span>}

        <div className="product-card-actions">
          <button
            className={`quick-add ${addedToCart ? 'added' : ''}`}
            onClick={handleAdd}
            disabled={product.stock === 0}
          >
            {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
          <button
            className={`wishlist-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            title={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {liked ? '❤' : '🤍'}
          </button>
        </div>
      </div>
      <div className="product-card-info">
        <div className="product-card-brand">{product.brand}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-tags">
          {product.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>
        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="price-current">${product.price}</span>
            {product.originalPrice && (
              <span className="price-original">${product.originalPrice}</span>
            )}
          </div>
          <div className="product-card-rating">
            <span className="star">★</span>
            <span>{product.rating.toFixed(1)}</span>
            <span className="review-count">({product.reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
