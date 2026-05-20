import { Link } from 'react-router-dom';

const earnMethods = [
  { icon: '🛍️', title: 'Make a Purchase', desc: 'Earn 10 points for every ₹100 spent on any purchase.', points: '+10 pts / ₹100' },
  { icon: '📸', title: 'Virtual Try-On', desc: 'Try on 5 outfits and earn bonus points automatically.', points: '+25 pts' },
  { icon: '👥', title: 'Refer a Friend', desc: 'Share TRYONGO with friends and earn when they shop.', points: '+100 pts' },
  { icon: '⭐', title: 'Leave a Review', desc: 'Share your honest feedback on purchased items.', points: '+15 pts' },
  { icon: '📱', title: 'Daily Check-in', desc: 'Open the app daily to earn streak bonus points.', points: '+5 pts / day' },
  { icon: '💝', title: 'Birthday Bonus', desc: 'Get special birthday points as our gift to you!', points: '+200 pts' },
];

const tiers = [
  {
    name: 'Bronze',
    icon: '🥉',
    range: '0 - 499 pts',
    perks: ['Free shipping on ₹999+', 'Birthday bonus', 'Early sale access'],
    active: false,
  },
  {
    name: 'Silver',
    icon: '🥈',
    range: '500 - 1,499 pts',
    perks: ['Free shipping always', '5% extra discount', 'Priority support', 'Birthday bonus 2x'],
    active: true,
  },
  {
    name: 'Gold',
    icon: '🥇',
    range: '1,500 - 4,999 pts',
    perks: ['10% extra discount', 'Free express shipping', 'Exclusive collections', 'Personal stylist'],
    active: false,
  },
  {
    name: 'Diamond',
    icon: '💎',
    range: '5,000+ pts',
    perks: ['15% extra discount', 'VIP events access', 'Free returns always', 'First look at launches', 'Dedicated concierge'],
    active: false,
  },
];

const redeemOptions = [
  { points: 100, reward: '₹50 off next order', icon: '🎫' },
  { points: 250, reward: 'Free accessory', icon: '🎁' },
  { points: 500, reward: '₹300 off any dress', icon: '👗' },
  { points: 1000, reward: 'Free outfit up to ₹999', icon: '🌟' },
];

function Rewards() {
  return (
    <div className="rewards-page page-enter" id="rewards-page">
      {/* Hero */}
      <div className="rewards-hero" id="rewards-hero">
        <h1>⭐ TRYONGO Rewards</h1>
        <p>Earn points with every action. Redeem for amazing rewards!</p>
        <div className="rewards-points-card">
          <div className="rewards-points-value">260</div>
          <div className="rewards-points-label">Total Points Earned</div>
          <div style={{ marginTop: '12px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
            Silver Tier • 240 points to Gold 🥇
          </div>
        </div>
      </div>

      <div className="rewards-container">
        {/* How to Earn */}
        <h2 className="rewards-section-title" id="earn-section">💰 How to Earn Points</h2>
        <div className="rewards-earn-grid">
          {earnMethods.map((method, i) => (
            <div key={i} className="rewards-earn-card" id={`earn-method-${i}`}>
              <div className="rewards-earn-icon">{method.icon}</div>
              <div className="rewards-earn-title">{method.title}</div>
              <div className="rewards-earn-desc">{method.desc}</div>
              <div className="rewards-earn-points">{method.points}</div>
            </div>
          ))}
        </div>

        {/* Reward Tiers */}
        <h2 className="rewards-section-title" id="tiers-section">🏆 Reward Tiers</h2>
        <div className="rewards-tiers">
          {tiers.map((tier, i) => (
            <div key={i} className={`rewards-tier ${tier.active ? 'active' : ''}`} id={`tier-${tier.name.toLowerCase()}`}>
              {tier.active && <span className="rewards-tier-badge">YOUR TIER</span>}
              <div className="rewards-tier-icon">{tier.icon}</div>
              <div className="rewards-tier-name">{tier.name}</div>
              <div className="rewards-tier-range">{tier.range}</div>
              <div className="rewards-tier-perks">
                {tier.perks.map((perk, j) => (
                  <div key={j} className="rewards-tier-perk">
                    <span style={{ color: 'var(--color-pink)' }}>✓</span>
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Redeem */}
        <h2 className="rewards-section-title" id="redeem-section">🎁 Redeem Your Points</h2>
        <div className="rewards-earn-grid" style={{ marginBottom: 'var(--space-3xl)' }}>
          {redeemOptions.map((opt, i) => (
            <div key={i} className="rewards-earn-card" id={`redeem-${i}`}>
              <div className="rewards-earn-icon">{opt.icon}</div>
              <div className="rewards-earn-title">{opt.reward}</div>
              <div className="rewards-earn-points">{opt.points} points</div>
              <button
                className="btn-primary"
                style={{ marginTop: '12px', fontSize: '0.85rem', padding: '10px 20px' }}
                disabled={260 < opt.points}
              >
                {260 >= opt.points ? 'Redeem Now' : 'Not Enough Points'}
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          textAlign: 'center',
          padding: 'var(--space-3xl)',
          background: 'linear-gradient(135deg, var(--color-pink-lightest), var(--color-white))',
          borderRadius: 'var(--radius-xl)',
          marginBottom: 'var(--space-xl)',
        }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Ready to Earn More? ✨</h2>
          <p style={{ color: 'var(--color-gray-dark)', marginBottom: '24px' }}>
            Start shopping and trying on outfits to rack up those points!
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link to="/shop" className="btn-primary" id="rewards-shop-cta">🛍️ Shop Now</Link>
            <Link to="/try-on" className="btn-pink" id="rewards-tryon-cta">✨ Try On</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Rewards;
