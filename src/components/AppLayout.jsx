import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Sidebar from './BottomNav'
import { useApp } from '../context/AppContext'

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { timerRunning, timerPaused } = useApp()
  const navigate     = useNavigate()
  const { pathname } = useLocation()

  const sessionActive = timerRunning || timerPaused

  return (
    <div className="app-shell">
      {/* Mobile topbar */}
      <div className="mobile-topbar">
        <span className="mobile-logo">StudyFlow</span>
        {!sessionActive
          ? <button className="hamburger" onClick={() => setSidebarOpen(true)}><span /><span /><span /></button>
          : <span style={{ fontSize: 12, color: 'var(--red)', fontWeight: 700 }}>🔒 SESSION ACTIVE</span>
        }
      </div>

      {/* Sidebar */}
      <Sidebar open={sidebarOpen && !sessionActive} onClose={() => setSidebarOpen(false)} locked={sessionActive} />

      {/* Desktop-only sidebar lock overlay — hidden on mobile via CSS */}
      {sessionActive && (
        <div
          className="sidebar-session-lock"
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

      <main className="main-content">
        <div className="page-wrapper">
          {children}
        </div>
      </main>
    </div>
  )
}
