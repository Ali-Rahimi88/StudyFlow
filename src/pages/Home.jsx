import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function Home() {
  const navigate = useNavigate()
  const { tasks, streak, pendingCount, completionRate, totalHours, profile } = useApp()
  const upcoming = tasks.filter(t => !t.done).slice(0, 3)

  return (
    <AppLayout>
      <div className="greeting-row">
        <div className="greeting-text">
          <h1>{getGreeting()}, {profile?.name || 'Alex'} 👋</h1>
          <p>You have {pendingCount} tasks pending today</p>
        </div>
        <span className="badge badge-green" style={{ fontSize: 13, padding: '6px 14px' }}>🔥 Day {streak} Streak</span>
      </div>

      <div className="focus-hero">
        <div className="focus-hero-text">
          <h2>⏱ Ready for deep work?</h2>
          <p>Block distractions and enter full focus mode</p>
          <button className="btn-primary" style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }} onClick={() => navigate('/focus')}>
            Start Focus Session →
          </button>
        </div>
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)' }}>
          <div style={{ fontSize: 52, fontWeight: 800 }}>25:00</div>
          <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Default Timer</div>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { icon: '📋', val: pendingCount, label: 'Tasks pending',    color: 'var(--purple-dim)', path: '/tasks' },
          { icon: '🔥', val: streak,       label: 'Day streak',       color: 'var(--green-dim)',  path: '/stats' },
          { icon: '📊', val: `${completionRate}%`, label: 'Completion rate', color: 'rgba(201,168,76,.15)', path: '/stats' },
          { icon: '⏱', val: `${totalHours}h`,     label: 'Total hours',     color: 'var(--red-dim)',    path: '/stats' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate(s.path)}>
            <div className="stat-card-icon" style={{ background: s.color }}>{s.icon}</div>
            <div>
              <div className="stat-card-val">{s.val}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div className="card-title">Up Next</div>
          <button className="btn-secondary" style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => navigate('/tasks')}>View all →</button>
        </div>
        {upcoming.length === 0
          ? <div style={{ color: 'var(--text-sec)', fontSize: 14, padding: '12px 0', textAlign: 'center' }}>All tasks done! 🎉</div>
          : upcoming.map(task => (
            <div className="upcoming-item" key={task.id} onClick={() => navigate('/tasks')}>
              <div className="upcoming-icon">📖</div>
              <div className="upcoming-info">
                <div className="upcoming-name">{task.name}</div>
                <div className="upcoming-meta">
                  <span>{task.subject}</span>
                  {task.time && <span>⏰ {task.time}</span>}
                </div>
              </div>
              <span className={`priority-chip priority-${task.priority}`}>{task.priority.toUpperCase()}</span>
            </div>
          ))
        }
      </div>
    </AppLayout>
  )
}
