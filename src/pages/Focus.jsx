import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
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
  const navigate = useNavigate()
  const {
    timerDur, timerSecs, timerRunning, timerPaused, timerDone,
    startTimer, pauseTimer, stopTimer, dismissDone,
    enterFullscreen, exitFullscreen,
  } = useApp()

  const [selectedDur, setSelectedDur] = useState(timerDur)
  const [overlay, setOverlay]         = useState(false)
  const [quote]                       = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)])

  // detect ESC from fullscreen while running
  useEffect(() => {
    if (!timerRunning || timerPaused) return
    const handler = () => {
      if (!document.fullscreenElement && timerRunning && !timerPaused) {
        setOverlay(true)
      }
    }
    document.addEventListener('fullscreenchange', handler)
    document.addEventListener('webkitfullscreenchange', handler)
    return () => {
      document.removeEventListener('fullscreenchange', handler)
      document.removeEventListener('webkitfullscreenchange', handler)
    }
  }, [timerRunning, timerPaused])

  // hide overlay when paused or done
  useEffect(() => {
    if (!timerRunning || timerDone) setOverlay(false)
  }, [timerRunning, timerDone])

  const handleStart = () => {
    setOverlay(false)
    startTimer(selectedDur)
  }

  const handleStop = () => {
    setOverlay(false)
    stopTimer()
    setSelectedDur(timerDur)
  }

  const returnToFocus = () => {
    setOverlay(false)
    enterFullscreen()
  }

  const mins = String(Math.floor(timerSecs / 60)).padStart(2, '0')
  const ss   = String(timerSecs % 60).padStart(2, '0')
  const R    = 96
  const circ = 2 * Math.PI * R
  const total = timerDur * 60
  const off   = circ * (1 - ((timerRunning || timerPaused) ? timerSecs / total : 1))

  return (
    <>
      {/* ── Distraction overlay ───────────────────────────────── */}
      {overlay && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(10,10,20,0.97)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 24, padding: 32, textAlign: 'center',
        }}>
          <div style={{ fontSize: 64 }}>🎯</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>
            You left your focus session
          </div>
          <div style={{ fontSize: 48, fontWeight: 800, color: '#6C63FF', letterSpacing: '-2px' }}>
            {mins}:{ss}
          </div>
          <div style={{ fontSize: 16, color: '#9B9BB4', maxWidth: 360, lineHeight: 1.6 }}>
            Your timer is still running. Return to your session and stay focused.
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={returnToFocus} style={{ padding: '14px 32px', background: '#6C63FF', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              ▶ Return to Focus
            </button>
            <button onClick={handleStop} style={{ padding: '14px 32px', background: 'rgba(255,107,107,0.15)', color: '#FF6B6B', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              ■ End Session
            </button>
          </div>
          <div style={{ fontSize: 13, color: '#5a5a7a', marginTop: 8 }}>{quote}</div>
        </div>
      )}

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
                <div className="timer-label">
                  {timerDone ? 'Complete!' : timerRunning && !timerPaused ? 'Focus session active' : timerPaused ? 'Paused' : 'Ready'}
                </div>
              </div>
            </div>

            {(timerRunning || timerPaused) && (
              <>
                <div className="apps-blocked-badge">🔒 Session Locked</div>
                <div className="blocked-text">Navigation disabled · Tab lock active · Fullscreen on</div>
              </>
            )}

            {!timerRunning && !timerDone && (
              <div style={{ width: '100%', marginBottom: 16 }}>
                <button className="btn-primary full" onClick={handleStart}>▶ Start Focus Session</button>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
                  Enters fullscreen · Locks navigation · Warns on tab close
                </div>
              </div>
            )}

            {(timerRunning || timerPaused) && (
              <div className="focus-btns">
                <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={pauseTimer}>
                  {timerPaused ? '▶ Resume' : '⏸ Pause'}
                </button>
                <button className="btn-stop" onClick={handleStop}>■ Stop</button>
              </div>
            )}

            {timerDone && (
              <div style={{ textAlign: 'center', width: '100%' }}>
                <div style={{ fontSize: 48, marginBottom: 10 }}>🎉</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Session Complete!</div>
                <div style={{ fontSize: 14, color: 'var(--text-sec)', marginBottom: 4 }}>You focused for {timerDur} minutes.</div>
                <div style={{ fontSize: 13, color: 'var(--green)', marginBottom: 20 }}>✓ Added to your study hours</div>
                <button className="btn-primary full" onClick={() => { dismissDone(); handleStart() }}>Start Another Session</button>
              </div>
            )}

            <div className="motivational">{quote}</div>
          </div>

          <div className="focus-sidebar-panel">
            <div className="card">
              <div className="card-title" style={{ marginBottom: 14 }}>Session Duration</div>
              <div className="duration-grid">
                {[15, 25, 45, 60].map(d => (
                  <button
                    key={d}
                    className={`duration-btn ${selectedDur === d ? 'selected' : ''}`}
                    onClick={() => { if (!timerRunning) setSelectedDur(d) }}
                    disabled={timerRunning}
                    style={{ opacity: timerRunning ? 0.4 : 1 }}
                  >
                    {d} min
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-title" style={{ marginBottom: 14 }}>Focus Protection</div>
              {[
                { label: 'Navigation lock',   desc: 'Sidebar & menu disabled during session' },
                { label: 'Tab close warning', desc: 'Browser warns before leaving' },
                { label: 'Fullscreen lock',   desc: 'Hides all other browser UI' },
                { label: 'Return overlay',    desc: 'Pulls you back if you escape' },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{f.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{f.desc}</div>
                  </div>
                  <span className={`badge ${timerRunning ? 'badge-green' : 'badge-purple'}`}>
                    {timerRunning ? 'Active' : 'Ready'}
                  </span>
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
    </>
  )
}
