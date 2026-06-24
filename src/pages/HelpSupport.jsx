import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

const FAQS = [
  { q: 'How does Focus Mode work?', a: 'Focus Mode starts a Pomodoro-style countdown timer (15, 25, 45, or 60 minutes). While active, it simulates blocking distracting apps like Instagram, YouTube, and TikTok. You can pause or stop the session at any time.' },
  { q: 'Is my data saved if I close the browser?', a: "Yes. All your data — tasks, goals, streak, settings, and profile — is stored in your browser's localStorage. It persists across sessions as long as you use the same browser and don't clear your browser data." },
  { q: 'How does the Streak Tracker work?', a: 'The streak tracker counts consecutive days you have used the app and completed at least one task. Your current streak, best streak, and weekly consistency are all visible on the Stats page.' },
  { q: 'Can I use StudyFlow on my phone?', a: 'Yes. StudyFlow is fully responsive and works on any device — desktop, tablet, or mobile browser. No app download is required.' },
  { q: 'How do I add a task?', a: 'Go to the Tasks page and click the "+ Add Task" button in the top right. Enter the task name, select a priority (High, Medium, or Low), and click Add Task. Tasks are saved automatically.' },
  { q: 'Can I delete my data?', a: 'Yes. Go to Settings → Data → Delete Account. This will permanently clear all your data from the browser. This action cannot be undone.' },
  { q: 'How do I change the Focus Mode timer duration?', a: 'You can change the default timer duration in Settings → Focus Mode → Timer Preferences. You can also select a different duration directly on the Focus page before starting a session.' },
  { q: 'Is StudyFlow free?', a: 'Yes. StudyFlow is completely free to use. No account, no subscription, no payment required.' },
]

export default function HelpSupport() {
  const navigate   = useNavigate()
  const [open, setOpen] = useState(null)
  const toggle = (i) => setOpen(p => p === i ? null : i)

  return (
    <AppLayout>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn-secondary" style={{ padding: '8px 14px' }} onClick={() => navigate('/profile')}>← Back</button>
          <div>
            <div className="page-title">Help & Support</div>
            <div className="page-subtitle">Frequently asked questions and contact</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 20, fontSize: 18 }}>Frequently Asked Questions</div>
        {FAQS.map((faq, i) => (
          <div key={i} style={{ borderBottom: '1px solid var(--border)' }}>
            <button
              onClick={() => toggle(i)}
              style={{ width: '100%', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', cursor: 'pointer', color: 'var(--text)', fontFamily: 'inherit', textAlign: 'left' }}
            >
              <span style={{ fontSize: 15, fontWeight: 600 }}>{faq.q}</span>
              <span style={{ fontSize: 18, color: 'var(--purple)', flexShrink: 0, marginLeft: 12, transition: 'transform 0.2s', transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
            </button>
            {open === i && (
              <div style={{ padding: '0 0 16px', fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>{faq.a}</div>
            )}
          </div>
        ))}
      </div>

      <div className="card" style={{ background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,.3)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)', background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>✉️</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Contact Us</div>
            <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.6, marginBottom: 12 }}>Have a question not covered here? Found a bug? Want to give feedback? We'd love to hear from you.</div>
            <a href="mailto:StudyFlow@startups.de" style={{ color: 'var(--purple)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>StudyFlow@startups.de</a>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>We typically respond within 1–2 business days.</div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
