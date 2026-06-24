import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

export default function Imprint({ standalone }) {
  const navigate = useNavigate()

  const content = (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>Legal</div>
        <div className="page-title">Imprint</div>
        <div className="page-subtitle">Impressum — Information according to § 5 TMG</div>
      </div>

      <div className="card" style={{ marginBottom: 16, background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,0.3)' }}>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--purple)' }}>Please note:</strong> StudyFlow is a non-commercial student academic project. It is not a registered business, startup, or professional service of any kind. This imprint is provided for transparency and compliance with German law (§ 5 TMG).
        </div>
      </div>

      {/* Project info */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Project Information</div>
        {[
          { label: 'Project Name',   value: 'StudyFlow' },
          { label: 'Type',           value: 'Non-commercial student academic project' },
          { label: 'Course',         value: 'Digital Work — Semester 4' },
          { label: 'University',     value: 'University of Europe for Applied Sciences (UE)' },
          { label: 'Supervised by',  value: 'Prof. Dr. Lauritz Lipp' },
          { label: 'Academic Year',  value: '2024 / 2025' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, minWidth: 140 }}>{row.label}</div>
            <div style={{ fontSize: 14, color: 'var(--text)' }}>{row.value}</div>
          </div>
        ))}
      </div>

      {/* Creators */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Created By</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { name: 'Ali Rahimi',    role: 'Co-Founder & Developer' },
            { name: 'Sayed Sayedi', role: 'Co-Founder & Designer' },
          ].map((p, i) => (
            <div key={i} style={{ padding: 16, background: 'var(--bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: 'var(--purple)' }}>{p.role}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>University of Europe for Applied Sciences</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Contact</div>
        {[
          { label: 'Email',   value: 'StudyFlow@startups.de' },
          { label: 'Website', value: 'https://studyflow-wt7f.onrender.com' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, minWidth: 140 }}>{row.label}</div>
            <div style={{ fontSize: 14, color: 'var(--purple)' }}>{row.value}</div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Disclaimer</div>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.8 }}>
          StudyFlow is provided for educational and demonstration purposes only. The creators and the University of Europe for Applied Sciences accept no liability for any damages arising from the use of this application. All content is the work of the named students and was created as part of an assessed academic course. No commercial relationship is implied or intended.
        </div>
      </div>

      {/* Links */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>External Links</div>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.8 }}>
          This application loads the Inter typeface from Google Fonts (fonts.googleapis.com). This constitutes a connection to Google's servers and is subject to Google's privacy policy (policies.google.com/privacy). No other external services are used.
        </div>
      </div>

      {!standalone && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn-secondary" onClick={() => navigate('/settings')}>← Back to Settings</button>
          <button className="btn-secondary" onClick={() => navigate('/app-privacy')}>Privacy Policy</button>
          <button className="btn-secondary" onClick={() => navigate('/app-terms')}>Terms of Use</button>
        </div>
      )}
    </div>
  )

  if (standalone) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '40px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <img src="/logo.png" alt="StudyFlow" style={{ width: 32, height: 32, borderRadius: '50%' }} onError={e => e.target.style.display='none'} />
            <span style={{ fontSize: 18, fontWeight: 800 }}>StudyFlow</span>
          </div>
          {content}
          <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={() => navigate('/')}>← Back to Home</button>
            <button className="btn-secondary" onClick={() => navigate('/app-privacy')}>Privacy Policy</button>
            <button className="btn-secondary" onClick={() => navigate('/app-terms')}>Terms of Use</button>
          </div>
        </div>
      </div>
    )
  }

  return <AppLayout>{content}</AppLayout>
}
