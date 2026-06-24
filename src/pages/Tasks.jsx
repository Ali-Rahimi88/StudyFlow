import { useState } from 'react'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

function todayString() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useApp()
  const [filter, setFilter]     = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName]   = useState('')
  const [newPriority, setNewPriority] = useState('medium')

  const filtered = tasks.filter(t => filter === 'all' || t.priority === filter)

  const handleAdd = () => {
    if (!newName.trim()) return
    addTask(newName.trim(), newPriority)
    setNewName(''); setNewPriority('medium'); setShowModal(false)
  }

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="page-title">Today's Tasks</div>
            <div className="page-subtitle">{todayString()}</div>
          </div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Task</button>
        </div>
      </div>

      <div className="tasks-toolbar">
        <div className="filter-row">
          {['all','high','medium','low'].map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-sec)' }}>{tasks.filter(t => t.done).length} / {tasks.length} completed</div>
      </div>

      <div className="tasks-table">
        <div className="tasks-table-header">
          <div /><div>Task</div><div>Priority</div><div>Subject</div><div />
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-sec)', fontSize: 14 }}>No tasks here. Add one →</div>
        )}
        {filtered.map(task => (
          <div key={task.id} className={`task-row ${task.done ? 'done' : ''}`}>
            <div className={`task-checkbox ${task.done ? 'checked' : ''}`} onClick={() => toggleTask(task.id)}>{task.done ? '✓' : ''}</div>
            <div className="task-name-cell">{task.name}</div>
            <div><span className={`priority-chip priority-${task.priority}`}>{task.priority.toUpperCase()}</span></div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)' }}>{task.subject}</div>
            <button className="task-delete-btn" onClick={() => deleteTask(task.id)}>×</button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Add New Task</div>
            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Task name</label>
            <input className="modal-input" placeholder="Task name..." value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} autoFocus />
            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Priority</label>
            <div className="priority-row">
              {['high','medium','low'].map(p => (
                <button key={p} className={`priority-btn ${newPriority === p ? `selected-${p}` : ''}`} onClick={() => setNewPriority(p)}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleAdd}>Add Task</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
