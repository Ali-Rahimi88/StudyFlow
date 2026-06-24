import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

const SECTIONS = [
  {
    title: '1. Overview',
    content: `StudyFlow is a student academic project, not a commercial product. It is a browser-based productivity app that stores all user data exclusively in your own browser using localStorage. No data is ever transmitted to any server, third party, or external service. We do not collect, process, or store any personal data on our end.`,
  },
  {
    title: '2. What Data Is Stored',
    content: `The following data may be stored locally in your browser's localStorage:

• Your name and field of study (entered during setup)
• A profile photo (if you choose to upload one, stored as a base64 string)
• Tasks you create, including their titles and priorities
• Study goals you set, including target dates
• Study group names and member emails you enter
• App preferences such as theme, timer duration, and break duration
• Daily activity log — a record of which days you were active (date keys only, no content)
• Focus session log — duration in minutes per day, used to calculate study hours
• Streak count and best streak
• GDPR consent acknowledgement

All of this data exists only on your device. It is never sent anywhere.`,
  },
  {
    title: '3. How Streak and Hours Are Calculated',
    content: `StudyFlow tracks your study streak and hours entirely on your device:

Streak: Each day you complete a task or finish a focus session, today's date is recorded in localStorage (sf_activity_log). On each app load, the app counts consecutive days backwards from today to calculate your streak. No personal content is stored — only the date.

Study Hours: Each time you complete or stop a focus session, the number of minutes is added to today's entry in sf_hours_log. The weekly chart and total hours are calculated from this log. Again, only durations are stored — no recording of what you studied.

Best Streak: Stored separately in sf_best_streak and updated automatically when your current streak exceeds it.`,
  },
  {
    title: '4. Cookies',
    content: `StudyFlow does not use cookies. The app uses the browser's localStorage API to save your preferences and data between sessions. localStorage is not a cookie and is not transmitted with HTTP requests. It is a local storage mechanism accessible only to the StudyFlow app running in your browser.`,
  },
  {
    title: '5. Third-Party Services',
    content: `StudyFlow does not integrate any third-party analytics, advertising, tracking, or data processing services. The only external resource loaded is the Inter font from Google Fonts, which is a standard CDN request subject to Google's own privacy policy (policies.google.com/privacy).`,
  },
  {
    title: '6. Your Rights (GDPR)',
    content: `Under the General Data Protection Regulation (GDPR), you have the following rights:

• Right to access — Open your browser's developer tools and inspect localStorage to see all stored data directly.
• Right to export — Go to Settings → Data → Export Study Data to download your tasks as a JSON file.
• Right to deletion — Go to Settings → Data → Delete Account to permanently erase all locally stored data including your activity log, hours log, streak, tasks, goals, groups, and profile.

Since all data is stored on your own device, you have full and immediate control at all times.`,
  },
  {
    title: '7. Data Retention',
    content: `Data is stored in your browser's localStorage until you explicitly delete it via Settings → Delete Account, or until you clear your browser's site data manually. No automatic deletion or expiry is applied. Closing the browser or turning off your device does not delete your data.`,
  },
  {
    title: '8. Children',
    content: `StudyFlow is intended for university students aged 18 and above. It is not directed at children under the age of 16. If you are under 16, please do not use this application.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `As this is an academic project under active development, this privacy policy may be updated. Any changes will be reflected on this page. Continued use of the app after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '10. Contact',
    content: `For any questions regarding this privacy policy or your data, contact us at:\nStudyFlow@startups.de`,
  },
]

export default function Privacy({ standalone }) {
  const navigate = useNavigate()

  const content = (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>Legal</div>
        <div className="page-title">Privacy Policy</div>
        <div className="page-subtitle">Last updated: June 2025</div>
      </div>

      <div className="card" style={{ marginBottom: 16, background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,0.3)' }}>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--purple)' }}>Short version:</strong> StudyFlow stores all data only in your browser. Nothing is sent to any server. Streak and study hours are calculated from your local activity. You can export or delete everything at any time from Settings.
        </div>
      </div>

      {SECTIONS.map((s, i) => (
        <div key={i} className="card" style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: 'var(--text)' }}>{s.title}</div>
          <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{s.content}</div>
        </div>
      ))}

      {!standalone && (
        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn-secondary" onClick={() => navigate('/settings')}>← Back to Settings</button>
          <button className="btn-secondary" onClick={() => navigate('/app-terms')}>Terms of Use →</button>
          <button className="btn-secondary" onClick={() => navigate('/app-imprint')}>Imprint →</button>
        </div>
      )}
    </div>
  )

  if (standalone) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '40px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <img src="/logo.png" alt="StudyFlow" style={{ width: 32, height: 32, borderRadius: '50%' }} onError={e => e.target.style.display='none'} />
            <span style={{ fontSize: 18, fontWeight: 800 }}>StudyFlow</span>
          </div>
          {content}
          <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={() => navigate('/')}>← Back to Home</button>
            <button className="btn-secondary" onClick={() => navigate('/terms')}>Terms of Use</button>
            <button className="btn-secondary" onClick={() => navigate('/imprint')}>Imprint</button>
          </div>
        </div>
      </div>
    )
  }

  return <AppLayout>{content}</AppLayout>
}
