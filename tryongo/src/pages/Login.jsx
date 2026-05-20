import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const { login, signup } = useApp();
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error on change
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (isSignup && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (isSignup && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const userData = {
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      points: 0,
      tier: 'Bronze',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    };

    if (isSignup) {
      signup(userData);
    } else {
      login(userData);
    }

    navigate('/');
  };

  return (
    <div className="login-page page-enter" id="login-page">
      <div className="login-container">
        {/* Left: Visual */}
        <div className="login-visual" id="login-visual">
          <div className="login-visual-content">
            <div className="login-visual-logo">
              <span className="try">TRY</span>
              <span className="ongo">ONGO</span>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ marginLeft: '2px', marginTop: '-10px' }}>
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="#FFB6D5" opacity="0.8"/>
              </svg>
            </div>
            <h2>Your Selfie Is Your Trial Room</h2>
            <p>Try outfits virtually before you buy. Join thousands of fashion lovers!</p>
            <div className="login-visual-features">
              <div className="login-visual-feature">
                <span>✨</span>
                <span>Virtual Try-On Technology</span>
              </div>
              <div className="login-visual-feature">
                <span>👗</span>
                <span>500+ Trending Outfits</span>
              </div>
              <div className="login-visual-feature">
                <span>🎁</span>
                <span>Earn Rewards with Every Purchase</span>
              </div>
              <div className="login-visual-feature">
                <span>🚚</span>
                <span>Free Shipping on ₹999+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="login-form-section" id="login-form-section">
          <div className="login-form-wrapper">
            <div className="login-form-header">
              <h1>{isSignup ? 'Create Account' : 'Welcome Back'}</h1>
              <p>{isSignup ? 'Join TRYONGO and start your fashion journey' : 'Sign in to continue shopping'}</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form" id="login-form">
              {isSignup && (
                <div className="login-form-group">
                  <label htmlFor="login-name">Full Name</label>
                  <div className="login-input-wrapper">
                    <span className="login-input-icon">👤</span>
                    <input
                      id="login-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={errors.name ? 'error' : ''}
                    />
                  </div>
                  {errors.name && <span className="login-error">{errors.name}</span>}
                </div>
              )}

              <div className="login-form-group">
                <label htmlFor="login-email">Email</label>
                <div className="login-input-wrapper">
                  <span className="login-input-icon">📧</span>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="login-error">{errors.email}</span>}
              </div>

              <div className="login-form-group">
                <label htmlFor="login-password">Password</label>
                <div className="login-input-wrapper">
                  <span className="login-input-icon">🔒</span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    className={errors.password ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.password && <span className="login-error">{errors.password}</span>}
              </div>

              {isSignup && (
                <div className="login-form-group">
                  <label htmlFor="login-confirm-password">Confirm Password</label>
                  <div className="login-input-wrapper">
                    <span className="login-input-icon">🔒</span>
                    <input
                      id="login-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      className={errors.confirmPassword ? 'error' : ''}
                    />
                  </div>
                  {errors.confirmPassword && <span className="login-error">{errors.confirmPassword}</span>}
                </div>
              )}

              {!isSignup && (
                <div className="login-forgot">
                  <a href="#">Forgot Password?</a>
                </div>
              )}

              <button type="submit" className="login-submit-btn" id="login-submit-btn">
                {isSignup ? 'Create Account ✨' : 'Sign In →'}
              </button>

              <div className="login-divider">
                <span>or continue with</span>
              </div>

              <div className="login-social-btns">
                <button type="button" className="login-social-btn" id="login-google">
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Google
                </button>
                <button type="button" className="login-social-btn" id="login-facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </button>
              </div>
            </form>

            <div className="login-switch">
              {isSignup ? (
                <p>Already have an account? <button type="button" onClick={() => setIsSignup(false)} id="switch-to-login">Sign In</button></p>
              ) : (
                <p>Don&apos;t have an account? <button type="button" onClick={() => setIsSignup(true)} id="switch-to-signup">Create Account</button></p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
