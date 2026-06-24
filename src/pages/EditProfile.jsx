import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

export default function EditProfile() {
  const navigate = useNavigate()
  const { profile, setProfile } = useApp()
  const [name, setName]   = useState(profile?.name || '')
  const [major, setMajor] = useState(profile?.major || '')
  const [photo, setPhoto] = useState(profile?.photo || null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const fileRef           = useRef()

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setPhoto(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    if (!name.trim())  { setError('Name is required.'); return }
    if (!major.trim()) { setError('Field of study is required.'); return }
    setProfile({ ...profile, name: name.trim(), major: major.trim(), photo })
    setSaved(true)
    setTimeout(() => navigate('/profile'), 800)
  }

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn-secondary" style={{ padding: '8px 14px' }} onClick={() => navigate('/profile')}>← Back</button>
          <div>
            <div className="page-title">Edit Profile</div>
            <div className="page-subtitle">Update your name, field of study, and photo</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 520 }}>
        <div className="card">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
            <div
              onClick={() => fileRef.current.click()}
              style={{ width: 100, height: 100, borderRadius: '50%', background: photo ? 'transparent' : 'var(--purple-dim)', border: '3px solid var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', marginBottom: 10 }}
            >
              {photo ? <img src={photo} alt="profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 36 }}>👤</span>}
            </div>
            <button className="btn-secondary" style={{ fontSize: 13, padding: '6px 16px' }} onClick={() => fileRef.current.click()}>Upload Photo</button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>Click avatar or button to upload</div>
          </div>

          <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Full Name</label>
          <input className="modal-input" placeholder="Your name" value={name} onChange={e => { setName(e.target.value); setError(''); setSaved(false) }} style={{ marginBottom: 16 }} />

          <label style={{ fontSize: 13, color: 'var(--text-sec)', fontWeight: 600, display: 'block', marginBottom: 6 }}>Field of Study / Major</label>
          <input className="modal-input" placeholder="e.g. Data Science" value={major} onChange={e => { setMajor(e.target.value); setError(''); setSaved(false) }} style={{ marginBottom: 8 }} />

          {error && <div style={{ fontSize: 13, color: 'var(--red)', marginBottom: 12 }}>{error}</div>}
          {saved && <div style={{ fontSize: 13, color: 'var(--green)', marginBottom: 12 }}>✓ Saved successfully!</div>}

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn-secondary" style={{ flex: 1 }} onClick={() => navigate('/profile')}>Cancel</button>
            <button className="btn-primary" style={{ flex: 1 }} onClick={handleSave}>Save Changes</button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
