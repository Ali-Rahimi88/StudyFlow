import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

const LEVEL_TITLES = [
  'Beginner',
  'Focused Learner',
  'Study Starter',
  'Task Master',
  'Consistent Achiever',
  'Deep Worker',
  'Focus Expert',
  'Streak Champion',
  'Study Warrior',
  'Knowledge Seeker',
  'Elite Scholar',
  'Focus Master',
  'Grand Scholar',
  'Study Legend',
  'Ultimate Achiever',
]

function getLevel(totalHours) {
  const level   = Math.floor(totalHours / 10) + 1
  const xp      = Math.round((totalHours % 10) * 10) / 10
  const xpMax   = 10
  const xpPct   = Math.round((xp / xpMax) * 100)
  const title   = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)]
  return { level, xp, xpMax, xpPct, title }
}

export default function Profile() {
  const navigate = useNavigate()
  const { streak, totalHours, profile } = useApp()
  const { level, xp, xpMax, xpPct, title } = getLevel(totalHours)

  const MENU = [
    { icon: '✏️', label: 'Edit Profile',    sub: 'Update name, photo and major',  action: () => navigate('/edit-profile') },
    { icon: '⭐', label: 'My Goals',         sub: 'Set and track study goals',     action: () => navigate('/goals') },
    { icon: '👥', label: 'Study Groups',    sub: 'Collaborate with classmates',   action: () => navigate('/study-groups') },
    { icon: '⚙️', label: 'Settings',         sub: 'App preferences',               action: () => navigate('/settings') },
    { icon: '❓', label: 'Help & Support',  sub: 'FAQ and contact',               action: () => navigate('/help') },
    { icon: 'ℹ️', label: 'About StudyFlow', sub: 'Our mission and team',          action: () => navigate('/about') },
  ]

  return (
    <AppLayout>
      <div className="page-header">
        <div className="page-title">Profile</div>
        <div className="page-subtitle">Manage your account and progress</div>
      </div>

      <div className="profile-layout">
        <div className="card">
          <div className="profile-card-center">
            <div className="profile-avatar" onClick={() => navigate('/edit-profile')} title="Click to edit profile">
              {profile?.photo
                ? <img src={profile.photo} alt="profile" />
                : <span>👤</span>
              }
              <div className="profile-avatar-badge">✏️</div>
            </div>
            <div className="profile-name">{profile?.name || 'Guest'}</div>
            <div className="profile-major">{profile?.major || 'Student'}</div>
            <span className="badge badge-purple">🏆 Level {level} {title}</span>

            <div style={{ width: '100%', marginTop: 20 }}>
              <div className="level-progress-label">
                <span>Progress to Level {level + 1}</span>
                <span>{xp}h / {xpMax}h</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${xpPct}%` }} />
              </div>
            </div>

            <div className="profile-stats-row">
              <div className="profile-stat">
                <div className="profile-stat-val">{streak}</div>
                <div className="profile-stat-name">Day Streak</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-val">{totalHours}h</div>
                <div className="profile-stat-name">Total Hours</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Quick Actions</div>
            <div className="menu-list">
              {MENU.map((item, i) => (
                <button key={i} className="menu-item" onClick={item.action}>
                  <div className="menu-item-left">
                    <span style={{ fontSize: 20 }}>{item.icon}</span>
                    <div>
                      <div>{item.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 2 }}>{item.sub}</div>
                    </div>
                  </div>
                  <span style={{ color: 'var(--text-muted)' }}>›</span>
                </button>
              ))}
            </div>
          </div>
          <button className="btn-danger" style={{ width: '100%', padding: 14, justifyContent: 'center' }}>↩ Logout</button>
        </div>
      </div>
    </AppLayout>
  )
}
