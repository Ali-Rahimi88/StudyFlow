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

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { streak, profile } = useApp()

  const go = (path) => { navigate(path); onClose() }

  return (
    <>
      <div className={`sidebar-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-circle">SF</div>
          <span className="sidebar-logo-name">StudyFlow</span>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Menu</div>
          {NAV.map(item => (
            <button
              key={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
              onClick={() => go(item.path)}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}

          <div className="sidebar-nav-label" style={{ marginTop: 8 }}>Account</div>
          {ACCOUNT_NAV.map(item => (
            <button
              key={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
              onClick={() => go(item.path)}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user" onClick={() => go('/profile')}>
            <div className="sidebar-avatar">
              {profile?.photo
                ? <img src={profile.photo} alt="avatar" />
                : '👤'
              }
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
