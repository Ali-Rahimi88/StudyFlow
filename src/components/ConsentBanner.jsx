import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const accepted = localStorage.getItem('sf_gdpr_consent')
    if (!accepted) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('sf_gdpr_consent', 'true')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'var(--bg-card)',
      borderTop: '1px solid var(--border)',
      padding: '20px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap',
      boxShadow: '0 -8px 32px rgba(0,0,0,0.3)',
    }}>
      <div style={{ flex: 1, minWidth: 260 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>🔒 Your Data & Privacy</div>
        <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>
          StudyFlow stores your name, tasks, goals, and preferences in your browser's localStorage. No data is sent to any server. By continuing, you acknowledge this.{' '}
          <span
            style={{ color: 'var(--purple)', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => navigate('/privacy')}
          >
            Privacy Policy
          </span>
          {' · '}
          <span
            style={{ color: 'var(--purple)', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => navigate('/terms')}
          >
            Terms of Use
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
        <button
          className="btn-secondary"
          style={{ fontSize: 13 }}
          onClick={() => navigate('/privacy')}
        >
          Learn More
        </button>
        <button
          className="btn-primary"
          style={{ fontSize: 13 }}
          onClick={accept}
        >
          I Understand
        </button>
      </div>
    </div>
  )
}
