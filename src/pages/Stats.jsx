import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

export default function Stats() {
  const { streak, bestStreak, weekDone, totalHours, studyHours, completionRate, tasks, WEEK } = useApp()
  const max   = Math.max(...studyHours)
  const today = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1
  const done  = tasks.filter(t => t.done).length

  return (
    <AppLayout>
      <div className="page-header">
        <div className="page-title">My Stats</div>
        <div className="page-subtitle">Track your progress and consistency</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { icon: '🔥', val: streak,          label: 'Current streak',   color: 'var(--purple)' },
          { icon: '🏆', val: bestStreak,       label: 'Best streak',      color: 'var(--green)' },
          { icon: '📊', val: `${completionRate}%`, label: 'Completion rate', color: 'var(--gold)' },
          { icon: '⏱', val: `${totalHours}h`, label: 'Total hours',      color: 'var(--red)' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-icon" style={{ background: `${s.color}22` }}>{s.icon}</div>
            <div><div className="stat-card-val" style={{ color: s.color }}>{s.val}</div><div className="stat-card-label">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-title" style={{ marginBottom: 20 }}>Weekly Streak</div>
          <div className="streak-display">
            <div className="streak-number">{streak}</div>
            <div className="streak-label">Day Streak</div>
          </div>
          <div className="week-row">
            {WEEK.map((d, i) => (
              <div className="week-day" key={i}>
                <div className={`week-dot ${weekDone[i] ? 'done' : ''} ${i === today ? 'today' : ''}`}>{weekDone[i] ? '✓' : ''}</div>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div className="card-title">Study Hours</div>
            <span style={{ fontSize: 12, color: 'var(--text-sec)' }}>This Week</span>
          </div>
          <div className="chart-bars">
            {studyHours.map((h, i) => (
              <div className="chart-bar-wrap" key={i}>
                <div className={`chart-bar ${i === today ? 'today-bar' : ''}`} style={{ height: `${(h / max) * 100}%` }} />
                <div className="chart-day">{WEEK[i]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Task Summary</div>
          {[
            { label: 'Tasks completed', val: done,                    color: 'var(--green)' },
            { label: 'Tasks remaining', val: tasks.length - done,     color: 'var(--red)' },
            { label: 'Total tasks',     val: tasks.length,            color: 'var(--purple)' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 14, color: 'var(--text-sec)' }}>{s.label}</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.val}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="fire-banner">⚡ You're on fire! Keep going 🔥</div>
          <div className="card" style={{ background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,.3)' }}>
            <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 600, marginBottom: 6 }}>💡 Keep it up!</div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>You're {bestStreak - streak} days away from beating your best streak of {bestStreak} days. Don't break the chain!</div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
