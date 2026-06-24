import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Setup() {
  const navigate = useNavigate()
  const { setProfile } = useApp()
  const [name, setName]   = useState('')
  const [major, setMajor] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!name.trim())  { setError('Please enter your name.'); return }
    if (!major.trim()) { setError('Please enter your field of study.'); return }
    setProfile({ name: name.trim(), major: major.trim(), photo: null })
    navigate('/home')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--purple-dim)', border: '2px solid var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 800, color: 'var(--purple)' }}>SF</div>
          <span style={{ fontSize: 22, fontWeight: 800 }}>StudyFlow</span>
        </div>
        <div className="card" style={{ padding: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Welcome 👋</h1>
          <p style={{ fontSize: 14, color: 'var(--text-sec)', marginBottom: 28, lineHeight: 1.6 }}>Quick setup before you start. This stays on your device.</p>

          <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Your name</label>
          <input className="modal-input" placeholder="e.g. Alex" value={name} onChange={e => { setName(e.target.value); setError('') }} onKeyDown={e => e.key === 'Enter' && handleSubmit()} autoFocus style={{ marginBottom: 16 }} />

          <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Field of study / Major</label>
          <input className="modal-input" placeholder="e.g. Data Science" value={major} onChange={e => { setMajor(e.target.value); setError('') }} onKeyDown={e => e.key === 'Enter' && handleSubmit()} style={{ marginBottom: 8 }} />

          {error && <div style={{ fontSize: 13, color: 'var(--red)', marginBottom: 16 }}>{error}</div>}
          <button className="btn-primary full" style={{ marginTop: 12 }} onClick={handleSubmit}>Let's Go →</button>
        </div>
        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 16 }}>No account needed. All data stays in your browser.</p>
      </div>
    </div>
  )
}
