import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allProducts } from '../context/AppContext';

const savedLooks = allProducts.slice(0, 6);

const sidebarLinks = [
  { icon: '👤', label: 'My Profile', section: 'profile' },
  { icon: '📦', label: 'My Orders', section: 'orders' },
  { icon: '💖', label: 'Saved Looks', section: 'looks' },
  { icon: '⚙️', label: 'Settings', section: 'settings' },
];

function Profile() {
  const { user, logout, cartItems, wishlistCount } = useApp();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('profile');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 98765 43210',
    address: '123 Fashion Street, Mumbai, Maharashtra 400001',
  });

  // Redirect to login if not logged in
  if (!user) {
    return (
      <div className="cart-page page-enter" id="profile-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">👤</div>
          <h2>Please Log In</h2>
          <p>You need to be logged in to view your profile.</p>
          <Link to="/login" className="btn-pink">
            🔐 Log In / Sign Up
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Mock orders from cart history
  const orders = cartItems.length > 0
    ? cartItems.map((item, i) => ({
        id: `ORD-2026-${1234 + i}`,
        name: item.name,
        date: 'May 2026',
        status: i === 0 ? 'Processing' : 'Delivered',
        image: item.image,
        price: item.price,
      }))
    : [
        { id: 'ORD-2026-1001', name: 'No orders yet', date: '-', status: 'processing', image: allProducts[0].image, price: 0 },
      ];

  return (
    <div className="profile-page page-enter" id="profile-page">
      {/* Header */}
      <div className="profile-header" id="profile-header">
        <div className="profile-header-inner">
          <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p>{user.email} • Member since {user.memberSince || 'May 2026'}</p>
            <div className="profile-stats">
              <div className="profile-stat">
                <div className="profile-stat-value">{user.points || 0}</div>
                <div className="profile-stat-label">Points</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-value">{cartItems.length}</div>
                <div className="profile-stat-label">In Cart</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-value">{wishlistCount}</div>
                <div className="profile-stat-label">Wishlist</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-value">{user.tier || 'Bronze'}</div>
                <div className="profile-stat-label">Tier</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-container" id="profile-container">
        {/* Sidebar */}
        <div className="profile-sidebar" id="profile-sidebar">
          {sidebarLinks.map(link => (
            <div
              key={link.section}
              className={`profile-sidebar-link ${activeSection === link.section ? 'active' : ''}`}
              onClick={() => setActiveSection(link.section)}
              id={`sidebar-${link.section}`}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </div>
          ))}
          <div className="profile-sidebar-link" style={{ marginTop: '8px', color: 'var(--color-pink)' }} onClick={handleLogout}>
            <span>🚪</span>
            <span>Log Out</span>
          </div>
        </div>

        {/* Content */}
        <div className="profile-content" id="profile-content">
          {/* Profile Info */}
          {activeSection === 'profile' && (
            <div className="profile-section animate-fade-in" id="section-profile">
              <h2>👤 Personal Information</h2>
              <div className="profile-settings-form">
                <div className="profile-form-group">
                  <label>Full Name</label>
                  <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} id="profile-name" />
                </div>
                <div className="profile-form-group">
                  <label>Email</label>
                  <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} id="profile-email" />
                </div>
                <div className="profile-form-group">
                  <label>Phone</label>
                  <input type="tel" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} id="profile-phone" />
                </div>
                <div className="profile-form-group">
                  <label>Address</label>
                  <input type="text" value={formData.address} onChange={(e) => handleInputChange('address', e.target.value)} id="profile-address" />
                </div>
                <button className="btn-primary" style={{ alignSelf: 'flex-start' }} id="save-profile-btn">Save Changes</button>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeSection === 'orders' && (
            <div className="profile-section animate-fade-in" id="section-orders">
              <h2>📦 My Orders</h2>
              <div className="profile-orders">
                {orders.map(order => (
                  <div key={order.id} className="profile-order" id={`order-${order.id}`}>
                    <div className="profile-order-image">
                      <img src={order.image} alt={order.name} />
                    </div>
                    <div className="profile-order-info">
                      <div className="profile-order-name">{order.name}</div>
                      <div className="profile-order-date">{order.id} • {order.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={`profile-order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                      {order.price > 0 && <div style={{ fontWeight: 700, marginTop: '4px' }}>₹{order.price}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Saved Looks */}
          {activeSection === 'looks' && (
            <div className="profile-section animate-fade-in" id="section-looks">
              <h2>💖 Saved Looks</h2>
              <p style={{ color: 'var(--color-gray-dark)', marginBottom: '16px', fontSize: '0.9rem' }}>
                Your virtual try-on looks saved for later
              </p>
              <div className="profile-saved-looks">
                {savedLooks.map(look => (
                  <Link to={`/product/${look.id}`} key={look.id} className="profile-saved-look" id={`saved-look-${look.id}`}>
                    <img src={look.image} alt={look.name} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Settings */}
          {activeSection === 'settings' && (
            <div className="profile-section animate-fade-in" id="section-settings">
              <h2>⚙️ Settings</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'Push Notifications', desc: 'Get notified about new arrivals and offers', defaultChecked: true },
                  { label: 'Email Newsletter', desc: 'Weekly fashion tips and exclusive deals', defaultChecked: true },
                  { label: 'SMS Updates', desc: 'Order status and delivery updates via SMS', defaultChecked: false },
                  { label: 'Dark Mode', desc: 'Switch to dark theme for comfortable browsing', defaultChecked: false },
                ].map((setting, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px', background: 'var(--color-gray-light)', borderRadius: '12px',
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{setting.label}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-dark)' }}>{setting.desc}</div>
                    </div>
                    <label style={{ position: 'relative', width: '48px', height: '26px', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={setting.defaultChecked} style={{ opacity: 0, width: 0, height: 0 }} id={`setting-${i}`} />
                      <span style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        background: setting.defaultChecked ? 'var(--color-pink)' : 'var(--color-gray)',
                        borderRadius: '26px', transition: '0.3s',
                      }}>
                        <span style={{
                          position: 'absolute', width: '20px', height: '20px',
                          left: setting.defaultChecked ? '24px' : '3px', top: '3px',
                          background: 'white', borderRadius: '50%', transition: '0.3s',
                        }}></span>
                      </span>
                    </label>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '24px' }}>
                <button className="btn-primary" style={{ marginRight: '12px' }} id="save-settings-btn">Save Settings</button>
                <button className="btn-secondary" style={{ color: '#EF4444', borderColor: '#EF4444' }}>Delete Account</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
