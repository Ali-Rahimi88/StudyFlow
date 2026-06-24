import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

const TEAM = [
  {
    name: 'Ali Rahimi',
    role: 'Co-Founder & Developer',
    photo: '/ali.jpg',
    description: 'Responsible for the full web app development — React architecture, routing, state management, UI implementation, and deployment on Render. Deleted Instagram, Facebook and WhatsApp to fight distraction. Built StudyFlow because the problem was personal.',
  },
  {
    name: 'Sayed Sayedi',
    role: 'Co-Founder & Designer',
    photo: '/sayed.jpg',
    description: 'Led the product design and visual identity — Figma prototype, user journey map, persona creation, FrameVR booth, and the AI agent Johnny. Turned the idea into a real interactive experience from concept to prototype.',
  },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn-secondary" style={{ padding: '8px 14px' }} onClick={() => navigate('/profile')}>← Back</button>
          <div>
            <div className="page-title">About StudyFlow</div>
            <div className="page-subtitle">Our mission, our story, our team</div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="card" style={{ marginBottom: 24, borderLeft: '4px solid var(--purple)' }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>Our Mission</div>
        <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.4, marginBottom: 12 }}>
          Every student knows what they should do.<br />StudyFlow makes sure they actually do it.
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.8 }}>
          We built StudyFlow because we lived the problem ourselves — endless scrolling, missed deadlines, and the guilt of wasted study sessions. No existing app solved it the right way. So we built one that blocks the distractions, organizes the day, and builds the habit of showing up consistently.
        </div>
      </div>

      {/* Stats */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { val: '3', label: 'Core Features', sub: 'Focus, Plan, Track', color: 'var(--purple)' },
          { val: '8', label: 'App Screens',   sub: 'Fully functional',   color: 'var(--green)' },
          { val: '100%', label: 'Free',        sub: 'No account needed', color: 'var(--red)' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `3px solid ${s.color}` }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* How it was built */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 14 }}>How It Was Built</div>
        <div className="grid-2">
          {[
            { icon: '⚛️', title: 'React + Vite', desc: 'Component-based architecture with React Router v6 for seamless client-side navigation.' },
            { icon: '💾', title: 'localStorage', desc: 'No backend, no database. All data lives in the browser — tasks, goals, streak, profile.' },
            { icon: '🎨', title: 'Pure CSS', desc: 'No UI library. Every style, animation, and layout written from scratch with CSS variables.' },
            { icon: '🚀', title: 'Render', desc: 'Deployed as a static site on Render with automatic deploys on every GitHub push.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* University context */}
      <div className="card" style={{ marginBottom: 24, background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,0.3)' }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>University Project</div>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>Digital Work/ Lab — Semester 4</div>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
          StudyFlow was developed as a final project for the Digital Work course at the University of Europe for Applied Sciences, under the supervision of Prof. Dr. Lauritz Lipp. The project spans user research, persona creation, journey mapping, Figma prototyping, web development, and a live VR trade show booth in FrameVR.
        </div>
      </div>

      {/* Team */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 20 }}>Meet the Team</div>
        <div className="grid-2">
          {TEAM.map((member, i) => (
            <div key={i} className="about-team-card card">
              <div className="about-avatar-wrap">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="about-avatar"
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                />
                <div className="about-avatar-fallback">👤</div>
              </div>
              <div className="about-member-name">{member.name}</div>
              <div className="about-member-role">{member.role}</div>
              <div className="about-member-desc">{member.description}</div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
