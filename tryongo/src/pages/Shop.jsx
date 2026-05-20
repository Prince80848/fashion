import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allProducts } from '../context/AppContext';

const filterOptions = ['All', 'Dresses', 'Tops', 'Bottoms', 'Co-ords', 'Jackets', 'Accessories'];

function Shop() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const { toggleWishlist, isWishlisted } = useApp();

  const filtered = activeFilter === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === activeFilter);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'low-high') return a.price - b.price;
    if (sortBy === 'high-low') return b.price - a.price;
    if (sortBy === 'newest') return b.id - a.id;
    return 0;
  });

  return (
    <div className="shop-page page-enter" id="shop-page">
      {/* Header */}
      <div className="shop-header" id="shop-header">
        <h1>Shop Collection</h1>
        <p>Discover the latest trends. Try before you buy with virtual try-on.</p>
      </div>

      <div className="section">
        <div className="section-inner">
          {/* Filters */}
          <div className="shop-filters" id="shop-filters">
            {filterOptions.map(filter => (
              <button
                key={filter}
                className={`shop-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
                id={`filter-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="shop-sort" id="shop-sort">
            <span style={{ fontSize: '0.9rem', color: 'var(--color-gray-dark)' }}>
              {sorted.length} products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              id="shop-sort-select"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className="products-grid" id="shop-products">
            {sorted.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-card" id={`shop-product-${product.id}`}>
                <div className="product-card-image">
                  {product.tag && <span className="product-card-tag">{product.tag}</span>}
                  <button
                    className={`product-card-wishlist ${isWishlisted(product.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product.id);
                    }}
                    aria-label="Add to wishlist"
                  >
                    {isWishlisted(product.id) ? '❤️' : '🤍'}
                  </button>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <button
                    className="product-card-tryon"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/try-on';
                    }}
                  >
                    ✨ Try It On
                  </button>
                </div>
                <div className="product-card-info">
                  <div className="product-card-name">{product.name}</div>
                  <div className="product-card-price">
                    ₹{product.price}
                    <span className="product-card-original-price">₹{product.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;
