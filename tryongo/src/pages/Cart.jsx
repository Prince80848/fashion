import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function Cart() {
  const { cartItems, updateCartQty, removeFromCart, cartCount } = useApp();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'TRYONGO20') {
      setPromoApplied(true);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalOriginal = cartItems.reduce((sum, item) => sum + item.originalPrice * item.qty, 0);
  const savings = totalOriginal - subtotal;
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal - promoDiscount + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-enter" id="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet. Start shopping!</p>
          <Link to="/shop" className="btn-pink" id="cart-empty-shop">
            🛍️ Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-enter" id="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart ({cartCount} items)</h1>
      </div>

      <div className="cart-container" id="cart-container">
        {/* Cart Items */}
        <div className="cart-items" id="cart-items">
          {cartItems.map((item, idx) => (
            <div key={`${item.id}-${item.size}-${item.color}-${idx}`} className="cart-item" id={`cart-item-${item.id}`}>
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-info">
                <div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-details">
                    Size: {item.size} • Color: {item.color}
                  </div>
                </div>
                <div className="cart-item-qty">
                  <button className="cart-qty-btn" onClick={() => updateCartQty(item.id, item.size, item.color, -1)}>−</button>
                  <span className="cart-qty-value">{item.qty}</span>
                  <button className="cart-qty-btn" onClick={() => updateCartQty(item.id, item.size, item.color, 1)}>+</button>
                </div>
              </div>
              <div className="cart-item-price">
                <div className="cart-item-price-value">₹{item.price * item.qty}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-dark)', textDecoration: 'line-through' }}>
                  ₹{item.originalPrice * item.qty}
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id, item.size, item.color)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary" id="cart-summary">
          <h3>Order Summary</h3>

          <div className="cart-summary-row">
            <span className="label">Subtotal</span>
            <span className="value">₹{subtotal}</span>
          </div>
          <div className="cart-summary-row savings">
            <span className="label">You Save</span>
            <span className="value">-₹{savings}</span>
          </div>
          {promoApplied && (
            <div className="cart-summary-row savings">
              <span className="label">Promo (TRYONGO20)</span>
              <span className="value">-₹{promoDiscount}</span>
            </div>
          )}
          <div className="cart-summary-row">
            <span className="label">Shipping</span>
            <span className="value">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          <div className="cart-summary-row total">
            <span className="label">Total</span>
            <span className="value">₹{total}</span>
          </div>

          <button className="btn-pink cart-checkout-btn" id="cart-checkout-btn" style={{ justifyContent: 'center' }}>
            Proceed to Checkout →
          </button>

          {/* Promo Code */}
          <div className="cart-promo">
            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              id="cart-promo-input"
            />
            <button onClick={applyPromo} id="cart-promo-btn">Apply</button>
          </div>
          {promoApplied && (
            <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '8px', fontWeight: 600 }}>
              ✓ Promo code applied! 20% off
            </p>
          )}

          {/* Trust Badges */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid var(--color-gray-light)',
          }}>
            {['🔒 Secure', '🚚 Free Ship', '↩️ Easy Return'].map((badge, i) => (
              <span key={i} style={{ fontSize: '0.75rem', color: 'var(--color-gray-dark)' }}>{badge}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
