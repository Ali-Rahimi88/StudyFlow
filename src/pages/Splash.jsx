import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Splash() {
  const navigate = useNavigate()
  const { profile } = useApp()
  const go = () => navigate(profile ? '/home' : '/setup')

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="landing-logo">
          <div className="landing-logo-circle">SF</div>
          <span className="landing-logo-name">StudyFlow</span>
        </div>
        <div className="landing-nav-links">
          <a className="landing-nav-link" href="#features">Features</a>
          <a className="landing-nav-link" href="#cta">About</a>
          <button className="btn-primary" onClick={go}>Open App →</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-eyebrow">🎓 Built for university students</div>
        <h1>Study smarter.<br /><span>Stay consistent.</span></h1>
        <p>StudyFlow eliminates distractions, organizes your day, and builds daily study habits that actually stick — all in one place.</p>
        <div className="hero-btns">
          <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={go}>Get Started Free →</button>
          <a className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }} href="#features">See How It Works</a>
        </div>
      </section>

      <section className="features-section" id="features">
        <h2>Everything you need to focus</h2>
        <p className="section-sub">Three powerful tools, one seamless experience.</p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-card-icon" style={{ background: 'var(--purple-dim)' }}>🎯</div>
            <h3>Focus Mode</h3>
            <p>Blocks distracting apps like Instagram, YouTube, and TikTok. Activates a Pomodoro-style timer so you can actually get work done.</p>
          </div>
          <div className="feature-card">
            <div className="feature-card-icon" style={{ background: 'var(--green-dim)' }}>📋</div>
            <h3>Task Planner</h3>
            <p>Organizes your day by priority so overwhelmed students always know exactly where to start — no more staring at a blank page.</p>
          </div>
          <div className="feature-card">
            <div className="feature-card-icon" style={{ background: 'var(--red-dim)' }}>🔥</div>
            <h3>Streak Tracker</h3>
            <p>Tracks your daily study consistency and keeps you motivated to show up every single day, even when you don't feel like it.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 60px 80px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
        {[
          { val: '25min', label: 'Default Pomodoro session', icon: '⏱' },
          { val: '3', label: 'Core features, one app', icon: '⚡' },
          { val: '100%', label: 'Free, no account needed', icon: '🎁' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: 28 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--purple)' }}>{s.val}</div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      <section className="cta-section" id="cta">
        <h2>Ready to take control?</h2>
        <p>Start your focus journey today. No sign-up required.</p>
        <button className="btn-primary" style={{ fontSize: 16, padding: '14px 40px' }} onClick={go}>Open StudyFlow →</button>
      </section>

      <footer className="landing-footer">
        <span>© 2025 StudyFlow — University of Europe for Applied Sciences</span>
        <span>Study smarter. Stay consistent.</span>
      </footer>
    </div>
  )
}
