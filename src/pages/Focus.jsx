import { useState, useEffect, useRef } from 'react'
import AppLayout from '../components/AppLayout'
import { useApp } from '../context/AppContext'

const QUOTES = [
  '"Stay strong! Every minute counts 💪"',
  '"Deep work is a superpower. Keep going."',
  '"You are building something great. Focus."',
  '"One session at a time. You got this."',
  '"Distractions are temporary. Results are permanent."',
]

export default function Focus() {
  const { timerPref } = useApp()
  const [dur, setDur]         = useState(timerPref)
  const [secs, setSecs]       = useState(timerPref * 60)
  const [running, setRunning] = useState(false)
  const [paused, setPaused]   = useState(false)
  const [done, setDone]       = useState(false)
  const [quote]               = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)])
  const ref                   = useRef(null)
  const total                 = dur * 60

  useEffect(() => {
    if (!running || paused) { clearInterval(ref.current); return }
    ref.current = setInterval(() => {
      setSecs(s => { if (s <= 1) { clearInterval(ref.current); setRunning(false); setDone(true); return 0 } return s - 1 })
    }, 1000)
    return () => clearInterval(ref.current)
  }, [running, paused])

  const start  = () => { setSecs(dur * 60); setDone(false); setRunning(true); setPaused(false) }
  const pause  = () => setPaused(p => !p)
  const stop   = () => { clearInterval(ref.current); setRunning(false); setPaused(false); setSecs(dur * 60); setDone(false) }
  const selDur = (d) => { if (running) return; setDur(d); setSecs(d * 60) }

  const mins = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss   = String(secs % 60).padStart(2, '0')
  const R    = 96
  const circ = 2 * Math.PI * R
  const off  = circ * (1 - ((running || paused) ? secs / total : 1))

  return (
    <AppLayout>
      <div className="page-header">
        <div className="page-title">Focus Mode</div>
        <div className="page-subtitle">Block distractions and enter deep work</div>
      </div>

      <div className="focus-layout">
        <div className="timer-center-card">
          <div className="timer-ring-wrap">
            <svg className="timer-ring-svg" viewBox="0 0 220 220" width="220" height="220">
              <circle className="timer-ring-bg" cx="110" cy="110" r={R} />
              <circle className="timer-ring-progress" cx="110" cy="110" r={R} strokeDasharray={circ} strokeDashoffset={off} />
            </svg>
            <div className="timer-inner">
              <div className="timer-display">{mins}:{ss}</div>
              <div className="timer-label">{done ? 'Complete!' : running && !paused ? 'Focus session active' : paused ? 'Paused' : 'Ready'}</div>
            </div>
          </div>

          {(running || paused) && (
            <>
              <div className="apps-blocked-badge">✓ Apps Blocked</div>
              <div className="blocked-text">Instagram, YouTube, TikTok blocked</div>
            </>
          )}

          {!running && !done && (
            <button className="btn-primary full" style={{ marginBottom: 16 }} onClick={start}>▶ Start Focus Session</button>
          )}

          {(running || paused) && (
            <div className="focus-btns">
              <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={pause}>{paused ? '▶ Resume' : '⏸ Pause'}</button>
              <button className="btn-stop" onClick={stop}>■ Stop</button>
            </div>
          )}

          {done && (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>🎉</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Session Complete!</div>
              <div style={{ fontSize: 14, color: 'var(--text-sec)', marginBottom: 20 }}>You focused for {dur} minutes.</div>
              <button className="btn-primary full" onClick={start}>Start Another Session</button>
            </div>
          )}

          <div className="motivational">{quote}</div>
        </div>

        <div className="focus-sidebar-panel">
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Session Duration</div>
            <div className="duration-grid">
              {[15, 25, 45, 60].map(d => (
                <button key={d} className={`duration-btn ${dur === d ? 'selected' : ''}`} onClick={() => selDur(d)} disabled={running}>{d} min</button>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Blocked Apps</div>
            {['Instagram', 'YouTube', 'TikTok', 'Facebook', 'Twitter'].map(app => (
              <div key={app} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <span>{app}</span>
                <span className="badge badge-red">Blocked</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,.3)' }}>
            <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 600, marginBottom: 8 }}>💡 Pomodoro Technique</div>
            <div style={{ fontSize: 13, color: 'var(--text-sec)', lineHeight: 1.6 }}>Work for 25 minutes, then take a 5-minute break. After 4 sessions, take a longer break of 15–30 minutes.</div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
