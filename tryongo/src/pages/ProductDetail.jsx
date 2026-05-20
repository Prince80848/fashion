import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allProducts } from '../context/AppContext';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const colors = [
  { name: 'Pink', hex: '#FF69B4' },
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Red', hex: '#FF1493' },
];

function ProductDetail() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const product = allProducts.find(p => p.id === Number(id)) || allProducts[0];
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Pink');
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const relatedProducts = allProducts
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, qty);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const descriptions = {
    Dresses: 'A beautiful dress perfect for brunches, dates, and special occasions. Made with premium fabric that keeps you comfortable all day long. Features a flattering silhouette with elegant detailing.',
    Tops: 'A versatile top that pairs perfectly with high-waisted jeans, skirts, or co-ord sets. Made with breathable fabric for ultimate comfort and style.',
    'Co-ords': 'A chic co-ord set that gives you a complete, polished look instantly. Premium blend fabric with matching top and bottom for effortless styling.',
    Jackets: 'A stylish jacket that elevates any outfit. Perfect layering piece for any season with premium finish and modern design.',
    Bottoms: 'A trendy bottom piece that pairs effortlessly with any top. Comfortable fit with premium fabric for all-day wear.',
  };

  const desc = descriptions[product.category] || descriptions['Dresses'];

  return (
    <div className="product-detail-page page-enter" id="product-detail-page">
      <div className="product-detail" id="product-detail">
        {/* Gallery */}
        <div className="product-detail-gallery" id="product-gallery">
          <div className="product-detail-main-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail-thumbnails">
            {[product.image, product.image, product.image].map((img, i) => (
              <div key={i} className={`product-detail-thumb ${i === 0 ? 'active' : ''}`}>
                <img src={img} alt={`${product.name} view ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="product-detail-info" id="product-info">
          <div className="product-detail-breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to="/shop">{product.category}</Link> / <span>{product.name}</span>
          </div>

          <h1 className="product-detail-title">{product.name}</h1>

          <div className="product-detail-rating">
            <div className="stars">
              {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <span className="count">(128 reviews)</span>
          </div>

          <div className="product-detail-price-section">
            <span className="product-detail-price">₹{product.price}</span>
            <span className="product-detail-original-price">₹{product.originalPrice}</span>
            <span className="product-detail-discount">{discount}% OFF</span>
          </div>

          <p className="product-detail-description">{desc}</p>

          {/* Size */}
          <div style={{ marginBottom: '24px' }}>
            <div className="product-detail-section-title">Select Size</div>
            <div className="product-detail-sizes">
              {sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                  id={`size-${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div style={{ marginBottom: '24px' }}>
            <div className="product-detail-section-title">Select Color</div>
            <div className="product-detail-colors">
              {colors.map(color => (
                <button
                  key={color.name}
                  className={`color-btn ${selectedColor === color.name ? 'active' : ''}`}
                  style={{ background: color.hex, border: color.hex === '#FFFFFF' ? '2px solid #ddd' : undefined }}
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={color.name}
                  id={`color-${color.name.toLowerCase()}`}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={{ marginBottom: '24px' }}>
            <div className="product-detail-section-title">Quantity</div>
            <div className="cart-item-qty">
              <button className="cart-qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="cart-qty-value">{qty}</span>
              <button className="cart-qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="product-detail-actions">
            <button
              className="btn-primary"
              onClick={handleAddToCart}
              id="add-to-cart-btn"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              {addedToCart ? '✓ Added to Cart!' : '🛒 Add to Cart'}
            </button>
            <Link
              to="/try-on"
              className="btn-pink"
              id="try-on-btn"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              ✨ Try It On
            </Link>
          </div>

          {/* Wishlist */}
          <button
            onClick={() => toggleWishlist(product.id)}
            style={{
              width: '100%',
              marginTop: '12px',
              padding: '12px',
              borderRadius: 'var(--radius-full)',
              border: wishlisted ? '2px solid var(--color-pink)' : '2px solid var(--color-gray)',
              background: wishlisted ? 'var(--color-pink-lightest)' : 'var(--color-white)',
              fontWeight: 600,
              fontSize: '0.95rem',
              color: wishlisted ? 'var(--color-pink)' : 'var(--color-gray-darker)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
            id="wishlist-btn"
          >
            {wishlisted ? '❤️ Added to Wishlist' : '🤍 Add to Wishlist'}
          </button>

          {/* Features */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            marginTop: '24px',
            padding: '20px',
            background: 'var(--color-gray-light)',
            borderRadius: '12px',
          }}>
            {[
              { icon: '🚚', text: 'Free Shipping' },
              { icon: '↩️', text: 'Easy Returns' },
              { icon: '🔒', text: 'Secure Payment' },
            ].map((feat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{feat.icon}</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-gray-darker)' }}>{feat.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="section" style={{ background: 'var(--color-gray-light)' }} id="related-products">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">You May Also Like</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="products-grid">
            {relatedProducts.map(p => (
              <Link to={`/product/${p.id}`} key={p.id} className="product-card">
                <div className="product-card-image">
                  {p.tag && <span className="product-card-tag">{p.tag}</span>}
                  <button
                    className={`product-card-wishlist ${isWishlisted(p.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(p.id);
                    }}
                  >
                    {isWishlisted(p.id) ? '❤️' : '🤍'}
                  </button>
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <button className="product-card-tryon" onClick={(e) => { e.preventDefault(); window.location.href = '/try-on'; }}>
                    ✨ Try It On
                  </button>
                </div>
                <div className="product-card-info">
                  <div className="product-card-name">{p.name}</div>
                  <div className="product-card-price">
                    ₹{p.price}
                    <span className="product-card-original-price">₹{p.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;
