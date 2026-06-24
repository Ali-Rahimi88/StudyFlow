import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const navigate = useNavigate()
  const { theme, toggleTheme, notifications, setNotifications, timerPref, setTimerPref, breakDuration, setBreakDuration } = useApp()

  const handleExport = () => {
    const data = { tasks: JSON.parse(localStorage.getItem('sf_tasks') || '[]'), exported: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'studyflow-data.json'; a.click()
    URL.revokeObjectURL(url)
  }

  const handleDelete = () => {
    if (window.confirm('Delete all data? This cannot be undone.')) { localStorage.clear(); navigate('/') }
  }

  return (
    <AppLayout>
      <div className="page-header">
        <div className="page-title">Settings</div>
        <div className="page-subtitle">Manage your preferences</div>
      </div>

      <div className="settings-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <div className="settings-section-title">Account</div>
            <div className="settings-card">
              <div className="settings-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/edit-profile')}>
                <div className="settings-row-left"><span className="settings-icon">👤</span><span className="settings-label">Edit Profile</span></div>
                <span className="settings-value">›</span>
              </div>
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">🔔</span><span className="settings-label">Email Notifications</span></div>
                <label className="toggle-wrap">
                  <input type="checkbox" checked={notifications} onChange={() => setNotifications(n => !n)} />
                  <span className="toggle-slider" />
                </label>
              </div>
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">🔒</span><span className="settings-label">Change Password</span></div>
                <span className="settings-value">›</span>
              </div>
            </div>
          </div>

          <div>
            <div className="settings-section-title">Appearance</div>
            <div className="settings-card">
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">🌙</span><span className="settings-label">Dark Mode</span></div>
                <label className="toggle-wrap">
                  <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
                  <span className="toggle-slider" />
                </label>
              </div>
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">🎨</span><span className="settings-label">Accent Color</span></div>
                <div className="accent-dot" />
              </div>
            </div>
          </div>

          <div>
            <div className="settings-section-title">Legal</div>
            <div className="settings-card">
              <div className="settings-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/app-privacy')}>
                <div className="settings-row-left"><span className="settings-icon">🔏</span><span className="settings-label">Privacy Policy</span></div>
                <span className="settings-value">›</span>
              </div>
              <div className="settings-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/app-terms')}>
                <div className="settings-row-left"><span className="settings-icon">📄</span><span className="settings-label">Terms of Use</span></div>
                <span className="settings-value">›</span>
              </div>
              <div className="settings-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/app-imprint')}>
                <div className="settings-row-left"><span className="settings-icon">🏛</span><span className="settings-label">Imprint</span></div>
                <span className="settings-value">›</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <div className="settings-section-title">Focus Mode</div>
            <div className="settings-card">
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">🚫</span><span className="settings-label">App Blocker Settings</span></div>
                <span className="settings-value">›</span>
              </div>
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">⏱</span><span className="settings-label">Timer Preferences</span></div>
                <select className="settings-select" value={timerPref} onChange={e => setTimerPref(Number(e.target.value))}>
                  {[15,25,45,60].map(d => <option key={d} value={d}>{d} min</option>)}
                </select>
              </div>
              <div className="settings-row">
                <div className="settings-row-left"><span className="settings-icon">☕</span><span className="settings-label">Break Duration</span></div>
                <select className="settings-select" value={breakDuration} onChange={e => setBreakDuration(Number(e.target.value))}>
                  {[5,10,15].map(d => <option key={d} value={d}>{d} min</option>)}
                </select>
              </div>
            </div>
          </div>

          <div>
            <div className="settings-section-title">Data</div>
            <div className="settings-card">
              <div className="settings-row" onClick={handleExport} style={{ cursor: 'pointer' }}>
                <div className="settings-row-left"><span className="settings-icon">⬇</span><span className="settings-label">Export Study Data</span></div>
                <span className="settings-value">Download ›</span>
              </div>
              <div className="settings-row" onClick={handleDelete} style={{ cursor: 'pointer' }}>
                <div className="settings-row-left"><span className="settings-icon" style={{ color: 'var(--red)' }}>🗑</span><span className="settings-label" style={{ color: 'var(--red)' }}>Delete Account</span></div>
                <span className="settings-value" style={{ color: 'var(--red)' }}>›</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
