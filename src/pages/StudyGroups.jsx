import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

const SUBJECTS = ['Mathematics','Computer Science','Engineering','Business','Economics','History','Physics','Chemistry','Literature','General']

export default function StudyGroups() {
  const navigate = useNavigate()
  const { groups, addGroup, deleteGroup } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [subject, setSubject]     = useState('General')
  const [invite, setInvite]       = useState('')
  const [invited, setInvited]     = useState([])
  const [error, setError]         = useState('')

  const addInvite = () => {
    const val = invite.trim()
    if (!val) return
    if (invited.includes(val)) { setInvite(''); return }
    setInvited(prev => [...prev, val])
    setInvite('')
  }

  const handleInviteKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addInvite() }
  }

  const handleAdd = () => {
    if (!groupName.trim()) { setError('Group name is required.'); return }
    addGroup(groupName.trim(), subject, invited)
    setGroupName(''); setSubject('General'); setInvite(''); setInvited([]); setError(''); setShowModal(false)
  }

  const closeModal = () => {
    setShowModal(false); setGroupName(''); setSubject('General'); setInvite(''); setInvited([]); setError('')
  }

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn-secondary" style={{ padding: '8px 14px' }} onClick={() => navigate('/profile')}>← Back</button>
            <div>
              <div className="page-title">Study Groups</div>
              <div className="page-subtitle">Create and manage your study groups</div>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>+ Create Group</button>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No study groups yet</div>
          <div style={{ fontSize: 14, color: 'var(--text-sec)', marginBottom: 20 }}>Create your first study group and collaborate with classmates.</div>
          <button className="btn-primary" onClick={() => setShowModal(true)}>+ Create Your First Group</button>
        </div>
      ) : (
        <div className="grid-2">
          {groups.map(group => (
            <div key={group.id} className="card" style={{ position: 'relative' }}>
              <button onClick={() => deleteGroup(group.id)} style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 18 }}>×</button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', background: 'var(--purple-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👥</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{group.name}</div>
                  <span className="badge badge-purple" style={{ fontSize: 11 }}>{group.subject}</span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-sec)', marginBottom: 12 }}>Created {group.created}</div>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Members</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {group.members.map((m, i) => (
                    <span key={i} style={{ fontSize: 12, background: 'var(--bg-card2)', border: '1px solid var(--border)', borderRadius: 20, padding: '3px 10px', color: 'var(--text-sec)' }}>{m}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 1, textAlign: 'center', padding: 10, background: 'var(--bg-card2)', borderRadius: 'var(--radius-sm)', fontSize: 13 }}>
                  <div style={{ fontWeight: 700, color: 'var(--purple)' }}>{group.members.length}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Members</div>
                </div>
                <div style={{ flex: 1, textAlign: 'center', padding: 10, background: 'var(--bg-card2)', borderRadius: 'var(--radius-sm)', fontSize: 13 }}>
                  <div style={{ fontWeight: 700, color: 'var(--green)' }}>Active</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Status</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Create Study Group</div>

            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Group Name</label>
            <input
              className="modal-input"
              placeholder="e.g. Statistics Study Squad"
              value={groupName}
              onChange={e => { setGroupName(e.target.value); setError('') }}
              autoFocus
            />

            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Subject</label>
            <select className="modal-input" value={subject} onChange={e => setSubject(e.target.value)} style={{ marginBottom: 16 }}>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>
              Invite Members <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
            </label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input
                className="modal-input"
                placeholder="e.g. student@ue-germany.de"
                value={invite}
                onChange={e => setInvite(e.target.value)}
                onKeyDown={handleInviteKey}
                style={{ marginBottom: 0, flex: 1 }}
              />
              <button
                className="btn-secondary"
                style={{ padding: '0 16px', flexShrink: 0 }}
                onClick={addInvite}
              >
                Add
              </button>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
              Press Enter or comma after each email, or click Add
            </div>

            {invited.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16, padding: 10, background: 'var(--bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                {invited.map((email, i) => (
                  <span key={i} style={{ fontSize: 12, background: 'var(--purple-dim)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 20, padding: '4px 10px', color: 'var(--purple)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    {email}
                    <span
                      style={{ cursor: 'pointer', fontWeight: 700, fontSize: 14, lineHeight: 1 }}
                      onClick={() => setInvited(prev => prev.filter((_, j) => j !== i))}
                    >×</span>
                  </span>
                ))}
              </div>
            )}

            {error && <div style={{ fontSize: 13, color: 'var(--red)', marginBottom: 12 }}>{error}</div>}

            <div className="modal-actions">
              <button className="btn-secondary" onClick={closeModal}>Cancel</button>
              <button className="btn-primary" onClick={handleAdd}>Create Group</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
