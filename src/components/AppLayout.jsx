import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Sidebar from './BottomNav'
import { useApp } from '../context/AppContext'

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { timerRunning, timerPaused } = useApp()
  const navigate   = useNavigate()
  const { pathname } = useLocation()

  const sessionActive = timerRunning || timerPaused

  const handleNavAttempt = (e) => {
    if (sessionActive) {
      e.preventDefault()
      e.stopPropagation()
      // redirect to focus page with a shake effect via URL if not already there
      if (pathname !== '/focus') navigate('/focus')
    }
  }

  return (
    <div className="app-shell">
      <div className="mobile-topbar">
        <span className="mobile-logo">StudyFlow</span>
        {!sessionActive && (
          <button className="hamburger" onClick={() => setSidebarOpen(true)}>
            <span /><span /><span />
          </button>
        )}
        {sessionActive && (
          <span style={{ fontSize: 12, color: 'var(--red)', fontWeight: 700 }}>🔒 SESSION ACTIVE</span>
        )}
      </div>

      {/* Sidebar — locked during session */}
      <Sidebar open={sidebarOpen && !sessionActive} onClose={() => setSidebarOpen(false)} locked={sessionActive} />

      {/* Transparent lock overlay on sidebar during session */}
      {sessionActive && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0,
            width: 'var(--sidebar-w)', height: '100vh',
            zIndex: 201, cursor: 'not-allowed',
            background: 'rgba(10,10,20,0.6)',
            backdropFilter: 'blur(2px)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
          onClick={() => navigate('/focus')}
        >
          <div style={{ fontSize: 28 }}>🔒</div>
          <div style={{ fontSize: 12, color: 'var(--red)', fontWeight: 700, textAlign: 'center', padding: '0 16px' }}>
            Focus session active
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', padding: '0 16px' }}>
            Click to return
          </div>
        </div>
      )}

      <main className="main-content" onClick={sessionActive && location.pathname !== '/focus' ? handleNavAttempt : undefined}>
        <div className="page-wrapper">
          {children}
        </div>
      </main>
    </div>
  )
}
