import { useState } from 'react'
import Sidebar from './BottomNav'

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <div className="mobile-topbar">
        <span className="mobile-logo">StudyFlow</span>
        <button className="hamburger" onClick={() => setSidebarOpen(true)}>
          <span /><span /><span />
        </button>
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-content">
        <div className="page-wrapper">
          {children}
        </div>
      </main>
    </div>
  )
}
