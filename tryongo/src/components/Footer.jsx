import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand" id="footer-brand">
            <div className="navbar-logo-text" style={{ fontSize: '1.4rem' }}>
              <span className="try">TRY</span>
              <span className="ongo">ONGO</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ marginLeft: '2px', marginTop: '-8px' }}>
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="#FF1493" opacity="0.6"/>
              </svg>
            </div>
            <p className="footer-brand-desc">
              Your selfie is your trial room. Try outfits virtually before you buy with AI-powered virtual try-on technology. Fashion meets innovation.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-btn" aria-label="Instagram" id="footer-instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Twitter" id="footer-twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="YouTube" id="footer-youtube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
              <a href="#" className="footer-social-btn" aria-label="Pinterest" id="footer-pinterest">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 0 0-3.64 19.33c-.1-.87-.19-2.2.04-3.15.21-.86 1.35-5.72 1.35-5.72s-.34-.69-.34-1.7c0-1.6.93-2.79 2.08-2.79.98 0 1.46.74 1.46 1.62 0 .99-.63 2.47-.95 3.84-.27 1.14.57 2.07 1.7 2.07 2.04 0 3.41-2.57 3.41-5.6 0-2.31-1.56-4.04-4.4-4.04-3.21 0-5.21 2.39-5.21 5.07 0 .92.27 1.57.69 2.07.19.23.22.32.15.58l-.22.86c-.07.29-.31.39-.57.28C5.55 14.3 4.6 12.5 4.6 10.36c0-3.44 2.9-7.57 8.65-7.57 4.62 0 7.65 3.34 7.65 6.93 0 4.75-2.64 8.28-6.55 8.28-1.31 0-2.55-.71-2.97-1.52l-.82 3.24c-.25.96-.74 1.92-1.18 2.67A10 10 0 1 0 12 2z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column" id="footer-quick-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/shop">New Arrivals</Link></li>
              <li><Link to="/shop">Best Sellers</Link></li>
              <li><Link to="/try-on">Virtual Try-On</Link></li>
              <li><Link to="/shop">Collections</Link></li>
              <li><Link to="/shop">Sale</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer-column" id="footer-help">
            <h4>Help</h4>
            <ul>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Track Order</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-column" id="footer-newsletter">
            <h4>Stay in the Loop</h4>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7' }}>
              Get the latest trends, exclusive offers, and try-on updates delivered to your inbox.
            </p>
            <div className="footer-newsletter-input">
              <input type="email" placeholder="Enter your email" id="footer-email-input" />
              <button type="button" id="footer-subscribe-btn">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© 2026 TRYONGO. All rights reserved. Made with 💖</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
