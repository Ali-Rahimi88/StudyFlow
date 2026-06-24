import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const TEAM = [
  {
    name: 'Ali Rahimi',
    role: 'Co-Founder & Developer',
    photo: '/ali.jpg',
    description: 'Full web app development — React, routing, state, UI, and deployment. Deleted Instagram, Facebook and WhatsApp to fight distraction. Built StudyFlow because the problem was personal.',
  },
  {
    name: 'Sayed Sayedi',
    role: 'Co-Founder & Designer',
    photo: '/sayed.jpg',
    description: 'Product design and visual identity — Figma prototype, user journey map, persona, FrameVR booth, and AI agent Johnny. Turned the idea into a real interactive experience.',
  },
]

export default function Splash() {
  const navigate = useNavigate()
  const { profile } = useApp()
  const go = () => navigate(profile ? '/home' : '/setup')

  return (
    <div className="landing">

      {/* Nav */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <img src="/logo.png" alt="StudyFlow" style={{ width: 36, height: 36, borderRadius: '50%' }} onError={e => { e.target.style.display='none' }} />
          <span className="landing-logo-name">StudyFlow</span>
        </div>
        <div className="landing-nav-links">
          <a className="landing-nav-link" href="#features">Features</a>
          <a className="landing-nav-link landing-nav-link-hide" href="#about">About</a>
          <a className="landing-nav-link landing-nav-link-hide" href="#team">Team</a>
          <button className="btn-primary" onClick={go}>Open App →</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-eyebrow">🎓 Built for university students</div>
        <h1>Study smarter.<br /><span>Stay consistent.</span></h1>
        <p>StudyFlow eliminates distractions, organizes your day, and builds daily study habits that actually stick — all in one place.</p>
        <div className="hero-btns">
          <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={go}>Get Started Free →</button>
          <a className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }} href="#features">See How It Works</a>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <h2>Everything you need to focus</h2>
        <p className="section-sub">Three powerful tools, one seamless experience.</p>
        <div className="features-grid">
          {[
            { icon: '🎯', bg: 'var(--purple-dim)', title: 'Focus Mode',     desc: 'Blocks distracting apps like Instagram, YouTube, and TikTok. Activates a Pomodoro-style timer so you can actually get work done.' },
            { icon: '📋', bg: 'var(--green-dim)',  title: 'Task Planner',   desc: 'Organizes your day by priority so overwhelmed students always know exactly where to start — no more staring at a blank page.' },
            { icon: '🔥', bg: 'var(--red-dim)',    title: 'Streak Tracker', desc: "Tracks your daily study consistency and keeps you motivated to show up every single day, even when you don't feel like it." },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-card-icon" style={{ background: f.bg }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="landing-stats-section">
        {[
          { val: '25min', label: 'Default Pomodoro session', icon: '⏱' },
          { val: '3',     label: 'Core features, one app',   icon: '⚡' },
          { val: '100%',  label: 'Free, no account needed',  icon: '🎁' },
        ].map((s, i) => (
          <div key={i} className="card landing-stat-card">
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--purple)' }}>{s.val}</div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* About */}
      <section id="about" className="landing-about-section">
        <div className="landing-section-inner">
          <div className="landing-eyebrow">About</div>
          <h2 className="landing-section-title">Why we built StudyFlow</h2>
          <p className="landing-section-sub">
            We built StudyFlow because we lived the problem ourselves — endless scrolling, missed deadlines, and the guilt of wasted study sessions. No existing app solved it the right way. So we built one.
          </p>

          <div className="landing-tech-grid">
            {[
              { icon: '⚛️', title: 'React + Vite',       desc: 'Modern component-based architecture with React Router v6 for seamless client-side navigation.' },
              { icon: '💾', title: 'localStorage Only',  desc: 'No backend, no database, no tracking. All data lives entirely in your browser.' },
              { icon: '🎨', title: 'Custom Design',      desc: 'No UI library. Every style written from scratch with CSS variables and a unified dark theme.' },
              { icon: '🚀', title: 'Deployed on Render', desc: 'Static site deployment with automatic builds on every GitHub push.' },
            ].map((item, i) => (
              <div key={i} className="landing-tech-item">
                <div style={{ fontSize: 28, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="landing-uni-card">
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--purple)', marginBottom: 8 }}>University of Europe for Applied Sciences</div>
            <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
              Digital Work — Semester 4 · Prof. Dr. Lauritz Lipp<br />
              Developed as a final project spanning user research, Figma prototyping, web development, and a live VR trade show booth in FrameVR.
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="landing-team-section">
        <div className="landing-section-inner">
          <div className="landing-eyebrow">The People</div>
          <h2 className="landing-section-title">Meet the Team</h2>
          <p className="landing-section-sub">Two students who turned a personal problem into a working product.</p>

          <div className="landing-team-grid">
            {TEAM.map((member, i) => (
              <div key={i} className="landing-team-card">
                <div className="landing-team-photo-wrap">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="landing-team-photo"
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  />
                  <div className="landing-team-fallback">👤</div>
                </div>
                <div className="landing-team-name">{member.name}</div>
                <div className="landing-team-role">{member.role}</div>
                <div className="landing-team-desc">{member.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <h2>Ready to take control?</h2>
        <p>Start your focus journey today. No sign-up required.</p>
        <button className="btn-primary" style={{ fontSize: 16, padding: '14px 40px' }} onClick={go}>Open StudyFlow →</button>
      </section>

      <footer className="landing-footer">
        <span>© 2025 StudyFlow — University of Europe for Applied Sciences</span>
        <div className="landing-footer-links">
          <span className="landing-footer-link" onClick={() => navigate('/privacy')}>Privacy Policy</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span className="landing-footer-link" onClick={() => navigate('/terms')}>Terms of Use</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span className="landing-footer-link" onClick={() => navigate('/imprint')}>Imprint</span>
        </div>
      </footer>
    </div>
  )
}
