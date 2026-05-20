import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout, cartCount, wishlistCount } = useApp();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" id="navbar-logo">
            <span className="navbar-logo-text">
              <span className="try">TRY</span>
              <span className="navbar-logo-hanger">
                <svg width="28" height="32" viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 8C14 5.79 12.21 4 10 4C7.79 4 6 5.79 6 8" stroke="#FF1493" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                  <path d="M1 14L14 8L27 14" stroke="#FF1493" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  <circle cx="14" cy="20" r="8" stroke="#FF1493" strokeWidth="2" fill="none"/>
                </svg>
              </span>
              <span className="ongo">NGO</span>
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginLeft: '-2px', marginTop: '-10px' }}>
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="url(#sparkleGrad)" opacity="0.7"/>
              <defs>
                <linearGradient id="sparkleGrad" x1="0" y1="0" x2="16" y2="16">
                  <stop offset="0%" stopColor="#FF1493"/>
                  <stop offset="100%" stopColor="#FFB6D5"/>
                </linearGradient>
              </defs>
            </svg>
          </Link>

          {/* Desktop Nav */}
          <div className="navbar-nav" id="navbar-nav">
            <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
            <Link to="/shop" className={isActive('/shop') ? 'active' : ''}>Shop</Link>
            <Link to="/try-on" className={isActive('/try-on') ? 'active' : ''}>Try On</Link>
            <Link to="/rewards" className={isActive('/rewards') ? 'active' : ''}>Rewards</Link>
          </div>

          {/* Actions */}
          <div className="navbar-actions" id="navbar-actions">
            {/* Auth: Show Login/Signup or User */}
            {user ? (
              <>
                <Link to="/profile" className="navbar-user" id="navbar-user">
                  <div className="navbar-user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <div className="navbar-user-info">
                    <span className="navbar-user-greeting">Hey, {user.name}! 👋</span>
                    <span className="navbar-user-subtitle">Ready to find your perfect look?</span>
                  </div>
                </Link>

                <Link to="/rewards" className="navbar-points" id="navbar-points">
                  <span className="navbar-points-icon">⭐</span>
                  <span className="navbar-points-text">{user.points} Points</span>
                  <span style={{ fontSize: '0.7rem', color: '#999' }}>›</span>
                </Link>
              </>
            ) : (
              <div className="navbar-auth-btns" id="navbar-auth-btns">
                <Link to="/login" className="navbar-login-btn" id="navbar-login-btn">
                  Log In
                </Link>
                <Link to="/login?signup=true" className="navbar-signup-btn" id="navbar-signup-btn">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Search */}
            <button className="navbar-icon-btn" id="navbar-search" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            {/* Wishlist */}
            <Link to="/shop" className="navbar-icon-btn" id="navbar-wishlist" aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="navbar-icon-btn" id="navbar-cart" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>

            {/* Logout (when logged in) */}
            {user && (
              <button className="navbar-icon-btn" onClick={logout} aria-label="Logout" title="Logout" id="navbar-logout">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            )}

            {/* Mobile Toggle */}
            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              id="navbar-mobile-toggle"
            >
              {mobileOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className={`navbar-mobile ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" className={isActive('/') ? 'active' : ''}>🏠 Home</Link>
        <Link to="/shop" className={isActive('/shop') ? 'active' : ''}>🛍️ Shop</Link>
        <Link to="/try-on" className={isActive('/try-on') ? 'active' : ''}>👗 Try On</Link>
        <Link to="/rewards" className={isActive('/rewards') ? 'active' : ''}>⭐ Rewards</Link>
        {user ? (
          <>
            <Link to="/profile" className={isActive('/profile') ? 'active' : ''}>👤 Profile</Link>
            <Link to="/cart" className={isActive('/cart') ? 'active' : ''}>🛒 Cart ({cartCount})</Link>
            <button onClick={logout} style={{ textAlign: 'left', fontSize: '1.2rem', fontWeight: 600, padding: '16px 0', borderBottom: '1px solid var(--color-gray-light)' }}>🚪 Log Out</button>
          </>
        ) : (
          <Link to="/login" className={isActive('/login') ? 'active' : ''}>🔐 Log In / Sign Up</Link>
        )}
      </div>
    </>
  );
}

export default Navbar;
