import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

export default function Goals() {
  const navigate = useNavigate()
  const { goals, addGoal, toggleGoal, deleteGoal } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle]         = useState('')
  const [date, setDate]           = useState('')
  const [error, setError]         = useState('')

  const handleAdd = () => {
    if (!title.trim()) { setError('Goal title is required.'); return }
    addGoal(title.trim(), date)
    setTitle(''); setDate(''); setError(''); setShowModal(false)
  }

  const pending   = goals.filter(g => !g.done)
  const completed = goals.filter(g => g.done)

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn-secondary" style={{ padding: '8px 14px' }} onClick={() => navigate('/profile')}>← Back</button>
            <div>
              <div className="page-title">My Goals</div>
              <div className="page-subtitle">Set and track your study goals</div>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Goal</button>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-card-icon" style={{ background: 'var(--purple-dim)' }}>⭐</div><div><div className="stat-card-val">{goals.length}</div><div className="stat-card-label">Total goals</div></div></div>
        <div className="stat-card"><div className="stat-card-icon" style={{ background: 'var(--green-dim)' }}>✓</div><div><div className="stat-card-val" style={{ color: 'var(--green)' }}>{completed.length}</div><div className="stat-card-label">Completed</div></div></div>
        <div className="stat-card"><div className="stat-card-icon" style={{ background: 'var(--red-dim)' }}>◷</div><div><div className="stat-card-val" style={{ color: 'var(--red)' }}>{pending.length}</div><div className="stat-card-label">In progress</div></div></div>
      </div>

      {pending.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>Active Goals</div>
          {pending.map(goal => (
            <div key={goal.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
              <div className="task-checkbox" onClick={() => toggleGoal(goal.id)} style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{goal.title}</div>
                {goal.date && <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 3 }}>Target: {goal.date}</div>}
              </div>
              <button className="task-delete-btn" onClick={() => deleteGoal(goal.id)}>×</button>
            </div>
          ))}
        </div>
      )}

      {completed.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ marginBottom: 16, color: 'var(--green)' }}>✓ Completed Goals</div>
          {completed.map(goal => (
            <div key={goal.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--border)', opacity: 0.6 }}>
              <div className="task-checkbox checked" onClick={() => toggleGoal(goal.id)}>✓</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, textDecoration: 'line-through', color: 'var(--text-muted)' }}>{goal.title}</div>
                {goal.date && <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 3 }}>Target: {goal.date}</div>}
              </div>
              <button className="task-delete-btn" onClick={() => deleteGoal(goal.id)}>×</button>
            </div>
          ))}
        </div>
      )}

      {goals.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>⭐</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No goals yet</div>
          <div style={{ fontSize: 14, color: 'var(--text-sec)', marginBottom: 20 }}>Set your first study goal to get started.</div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Your First Goal</button>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Add New Goal</div>
            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Goal Title</label>
            <input className="modal-input" placeholder="e.g. Complete all assignments before Friday" value={title} onChange={e => { setTitle(e.target.value); setError('') }} onKeyDown={e => e.key === 'Enter' && handleAdd()} autoFocus />
            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Target Date (optional)</label>
            <input className="modal-input" type="date" value={date} onChange={e => setDate(e.target.value)} style={{ marginBottom: 8, colorScheme: 'dark' }} />
            {error && <div style={{ fontSize: 13, color: 'var(--red)', marginBottom: 12 }}>{error}</div>}
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleAdd}>Add Goal</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
