import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const NAV = [
  { path: '/home',   label: 'Home',  icon: '⌂' },
  { path: '/tasks',  label: 'Tasks', icon: '☑' },
  { path: '/focus',  label: 'Focus', icon: '◷' },
  { path: '/stats',  label: 'Stats', icon: '↗' },
]

const ACCOUNT_NAV = [
  { path: '/profile',  label: 'Profile',  icon: '👤' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar({ open, onClose, locked }) {
  const navigate   = useNavigate()
  const { pathname } = useLocation()
  const { streak, profile, timerRunning, timerPaused, timerSecs, timerDur } = useApp()

  const sessionActive = timerRunning || timerPaused

  const go = (path) => {
    if (locked) return
    navigate(path)
    onClose()
  }

  const mins = String(Math.floor(timerSecs / 60)).padStart(2, '0')
  const ss   = String(timerSecs % 60).padStart(2, '0')

  return (
    <>
      <div className={`sidebar-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-circle">SF</div>
          <span className="sidebar-logo-name">StudyFlow</span>
        </div>

        {/* Session indicator in sidebar */}
        {sessionActive && (
          <div style={{ margin: '8px 12px', padding: '10px 14px', background: 'var(--red-dim)', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--red)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>🔒 Focus Active</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--red)', letterSpacing: '-1px' }}>{mins}:{ss}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Navigation locked</div>
          </div>
        )}

        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Menu</div>
          {NAV.map(item => (
            <button
              key={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
              onClick={() => go(item.path)}
              style={{ opacity: locked && item.path !== '/focus' ? 0.35 : 1, cursor: locked && item.path !== '/focus' ? 'not-allowed' : 'pointer' }}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
              {locked && item.path !== '/focus' && <span style={{ marginLeft: 'auto', fontSize: 12 }}>🔒</span>}
            </button>
          ))}

          <div className="sidebar-nav-label" style={{ marginTop: 8 }}>Account</div>
          {ACCOUNT_NAV.map(item => (
            <button
              key={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
              onClick={() => go(item.path)}
              style={{ opacity: locked ? 0.35 : 1, cursor: locked ? 'not-allowed' : 'pointer' }}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
              {locked && <span style={{ marginLeft: 'auto', fontSize: 12 }}>🔒</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user" onClick={() => go('/profile')} style={{ opacity: locked ? 0.35 : 1, cursor: locked ? 'not-allowed' : 'pointer' }}>
            <div className="sidebar-avatar">
              {profile?.photo ? <img src={profile.photo} alt="avatar" /> : '👤'}
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{profile?.name || 'Guest'}</div>
              <div className="sidebar-user-role">{profile?.major || 'Student'} · 🔥 {streak}d</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
