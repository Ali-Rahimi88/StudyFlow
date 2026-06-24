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
          <div className="landing-logo-circle">SF</div>
          <span className="landing-logo-name">StudyFlow</span>
        </div>
        <div className="landing-nav-links">
          <a className="landing-nav-link" href="#features">Features</a>
          <a className="landing-nav-link" href="#about">About</a>
          <a className="landing-nav-link" href="#team">Team</a>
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
            { icon: '🎯', bg: 'var(--purple-dim)', title: 'Focus Mode', desc: 'Blocks distracting apps like Instagram, YouTube, and TikTok. Activates a Pomodoro-style timer so you can actually get work done.' },
            { icon: '📋', bg: 'var(--green-dim)',  title: 'Task Planner', desc: 'Organizes your day by priority so overwhelmed students always know exactly where to start — no more staring at a blank page.' },
            { icon: '🔥', bg: 'var(--red-dim)',    title: 'Streak Tracker', desc: 'Tracks your daily study consistency and keeps you motivated to show up every single day, even when you don\'t feel like it.' },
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
      <section style={{ padding: '0 60px 80px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
        {[
          { val: '25min', label: 'Default Pomodoro session', icon: '⏱' },
          { val: '3',     label: 'Core features, one app',  icon: '⚡' },
          { val: '100%',  label: 'Free, no account needed', icon: '🎁' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: 28 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--purple)' }}>{s.val}</div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* About */}
      <section id="about" style={{ padding: '80px 60px', background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 12, textAlign: 'center' }}>About</div>
          <h2 style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-1px', textAlign: 'center', marginBottom: 16 }}>Why we built StudyFlow</h2>
          <p style={{ fontSize: 16, color: 'var(--text-sec)', lineHeight: 1.8, textAlign: 'center', maxWidth: 660, margin: '0 auto 56px' }}>
            We built StudyFlow because we lived the problem ourselves — endless scrolling, missed deadlines, and the guilt of wasted study sessions. No existing app solved it the right way. So we built one.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 48 }}>
            {[
              { icon: '⚛️', title: 'React + Vite', desc: 'Modern component-based architecture with React Router v6 for seamless client-side navigation.' },
              { icon: '💾', title: 'localStorage Only', desc: 'No backend, no database, no tracking. All data lives entirely in your browser.' },
              { icon: '🎨', title: 'Custom Design', desc: 'No UI library. Every style written from scratch with CSS variables and a unified dark theme.' },
              { icon: '🚀', title: 'Deployed on Render', desc: 'Static site deployment with automatic builds on every GitHub push.' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: 20, background: 'var(--bg)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--purple-dim)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 'var(--radius)', padding: '24px 28px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--purple)', marginBottom: 8 }}>University of Europe for Applied Sciences</div>
            <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
              Digital Work — Semester 4 · Prof. Dr. Lauritz Lipp<br />
              Developed as a final project spanning user research, Figma prototyping, web development, and a live VR trade show booth in FrameVR.
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding: '80px 60px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 12, textAlign: 'center' }}>The People</div>
          <h2 style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-1px', textAlign: 'center', marginBottom: 16 }}>Meet the Team</h2>
          <p style={{ fontSize: 16, color: 'var(--text-sec)', lineHeight: 1.8, textAlign: 'center', marginBottom: 56 }}>Two students who turned a personal problem into a working product.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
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
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span
            style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color='var(--purple)'}
            onMouseLeave={e => e.target.style.color='var(--text-muted)'}
            onClick={() => navigate('/privacy')}
          >Privacy Policy</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span
            style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color='var(--purple)'}
            onMouseLeave={e => e.target.style.color='var(--text-muted)'}
            onClick={() => navigate('/terms')}
          >Terms of Use</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span
            style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color='var(--purple)'}
            onMouseLeave={e => e.target.style.color='var(--text-muted)'}
            onClick={() => navigate('/imprint')}
          >Imprint</span>
        </div>
      </footer>
    </div>
  )
}
