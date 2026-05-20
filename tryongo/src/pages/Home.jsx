import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allProducts } from '../context/AppContext';

// Import hero image
import heroModel from '../assets/hero-model.png';

const categories = [
  { name: 'Dresses', icon: '👗', count: 120 },
  { name: 'Tops', icon: '👚', count: 85 },
  { name: 'Bottoms', icon: '👖', count: 64 },
  { name: 'Co-ords', icon: '🎀', count: 42 },
  { name: 'Jackets', icon: '🧥', count: 38 },
  { name: 'Accessories', icon: '👜', count: 95 },
];

const recommendedProducts = allProducts.slice(0, 4);
const trendingProducts = allProducts.slice(4, 14);

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Fashion Blogger',
    text: '"TRYONGO is a game-changer! I can see exactly how an outfit looks on me before buying. No more returns!"',
    rating: 5,
    initial: 'P',
  },
  {
    name: 'Sneha Patel',
    role: 'College Student',
    text: '"The virtual try-on is so realistic! I saved so much time and money. Absolutely love this app!"',
    rating: 5,
    initial: 'S',
  },
  {
    name: 'Riya Gupta',
    role: 'Working Professional',
    text: '"Finally a shopping experience that feels personal. The recommendations are spot on every time."',
    rating: 4,
    initial: 'R',
  },
];

function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted, addToCart } = useApp();
  const wishlisted = isWishlisted(product.id);

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-${product.id}`}>
      <div className="product-card-image">
        {product.tag && <span className="product-card-tag">{product.tag}</span>}
        <button
          className={`product-card-wishlist ${wishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Add to wishlist"
        >
          {wishlisted ? '❤️' : '🤍'}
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
          {product.originalPrice && (
            <span className="product-card-original-price">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

function Home() {
  return (
    <div className="page-enter" id="home-page">
      {/* Hero Section */}
      <section className="hero-section" id="hero-section">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot"></span>
              Virtual Try-On
            </div>
            <h1 className="hero-title">
              Your Selfie<br />
              Is Your<br />
              <span className="highlight">Trial Room</span>
            </h1>
            <p className="hero-subtitle">
              Try outfits virtually before you buy. Upload your selfie, pick your style, and see how it looks on you — instantly!
            </p>
            <div className="hero-price">
              <span className="hero-price-label">Starting From</span>
              <span className="hero-price-value">₹399/-</span>
              <span className="hero-price-tag">Only</span>
            </div>
            <div className="hero-actions">
              <Link to="/try-on" className="btn-primary" id="hero-cta-primary">
                Try Now <span className="arrow">→</span>
              </Link>
              <Link to="/shop" className="btn-secondary" id="hero-cta-secondary">
                Browse Collection
              </Link>
            </div>
          </div>

          <div className="hero-image-wrapper">
            {/* Sparkles */}
            <span className="hero-sparkle">✦</span>
            <span className="hero-sparkle">✧</span>
            <span className="hero-sparkle">✦</span>

            <div className="hero-image-container">
              <img src={heroModel} alt="Fashion model showcasing TRYONGO virtual try-on" />
            </div>

            {/* Floating Product Cards */}
            <div className="hero-floating-cards">
              <div className="hero-float-card">
                <img src={allProducts[0].image} alt={allProducts[0].name} />
                <div>
                  <div className="hero-float-card-text">{allProducts[0].name}</div>
                  <div className="hero-float-card-price">₹{allProducts[0].price}</div>
                </div>
              </div>
              <div className="hero-float-card">
                <img src={allProducts[1].image} alt={allProducts[1].name} />
                <div>
                  <div className="hero-float-card-text">{allProducts[1].name}</div>
                  <div className="hero-float-card-price">₹{allProducts[1].price}</div>
                </div>
              </div>
              <div className="hero-float-card" style={{ animationDelay: '1.5s' }}>
                <img src={allProducts[2].image} alt={allProducts[2].name} />
                <div>
                  <div className="hero-float-card-text">{allProducts[2].name}</div>
                  <div className="hero-float-card-price">₹{allProducts[2].price}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="section" id="categories-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link to="/shop" key={cat.name} className="category-item" id={`category-${cat.name.toLowerCase()}`}>
                <div className="category-icon">{cat.icon}</div>
                <span className="category-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Try-On in 3 Easy Steps */}
      <section className="section steps-section" id="steps-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">Try-On in 3 Easy Steps</h2>
            <Link to="/try-on" className="section-link">How it works? →</Link>
          </div>
          <div className="steps-grid">
            <div className="step-card" id="step-1">
              <div className="step-number">1</div>
              <div className="step-icon">📸</div>
              <h3 className="step-title">Upload Selfie</h3>
              <p className="step-desc">Take or upload a clear selfie. It works with any photo!</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-card" id="step-2">
              <div className="step-number">2</div>
              <div className="step-icon">👗</div>
              <h3 className="step-title">Try On Outfits</h3>
              <p className="step-desc">See outfits on you instantly. Browse & pick your style!</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-card" id="step-3">
              <div className="step-number">3</div>
              <div className="step-icon">🛍️</div>
              <h3 className="step-title">Shop & Slay</h3>
              <p className="step-desc">Save, share or shop your favorite looks. Slay every day!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended For You */}
      <section className="section" id="recommended-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">Recommended For You</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="products-grid">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }} id="trending-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">🔥 Trending Now</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="trending-scroll">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" id="testimonials-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">What Our Users Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card" id={`testimonial-${i}`}>
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }, (_, j) => (
                    <span key={j}>{j < t.rating ? '★' : '☆'}</span>
                  ))}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-user">
                  <div className="testimonial-avatar">{t.initial}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" id="cta-section">
        <div className="section-inner">
          <div className="cta-banner">
            <div className="cta-content">
              <h2>Your Personal<br />Stylist Is Here ✨</h2>
              <p>
                Experience the future of fashion shopping. Upload once, try unlimited outfits, and never worry about returns again.
              </p>
              <div className="cta-features">
                <div className="cta-feature">
                  <span className="cta-feature-icon">🎯</span>
                  <span>Smart size & fit recommendations</span>
                </div>
                <div className="cta-feature">
                  <span className="cta-feature-icon">⚡</span>
                  <span>Instant virtual try-on in seconds</span>
                </div>
                <div className="cta-feature">
                  <span className="cta-feature-icon">💰</span>
                  <span>Save money — reduce returns by 80%</span>
                </div>
              </div>
              <Link to="/try-on" className="btn-pink" id="cta-try-now">
                Start Your Free Try-On ✨
              </Link>
            </div>
            <div className="cta-phone">
              <div className="cta-phone-mockup">
                <div className="cta-phone-screen">
                  <div className="logo-text">
                    <span className="try">TRY</span>
                    <span className="ongo">ONGO</span>
                  </div>
                  <p>Your Personal Stylist</p>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FF1493, #FFB6D5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.5rem',
                    margin: '10px 0'
                  }}>
                    👗
                  </div>
                  <p style={{ fontSize: '0.7rem', color: '#999' }}>Upload • Try • Slay</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
