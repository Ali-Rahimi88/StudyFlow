import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

const SECTIONS = [
  {
    title: '1. Nature of This Project',
    content: `StudyFlow is a student academic project developed as part of the Digital Work course at the University of Europe for Applied Sciences (UE), under the supervision of Prof. Dr. Lauritz Lipp. It is not a commercial product, not a registered company, and not a professional service. It is provided as-is for educational and demonstration purposes.`,
  },
  {
    title: '2. Acceptance of Terms',
    content: `By accessing and using StudyFlow, you accept these Terms of Use in full. If you do not agree with any part of these terms, you must not use the application.`,
  },
  {
    title: '3. Permitted Use',
    content: `StudyFlow is intended for personal, non-commercial use by university students and individuals who wish to improve their study habits. You may use the app to manage tasks, track your study streak, and run focus sessions for your own personal productivity.`,
  },
  {
    title: '4. Prohibited Use',
    content: `You must not:
• Use StudyFlow for any unlawful purpose
• Attempt to reverse-engineer, copy, or redistribute the application
• Use the app in any way that could damage, overload, or impair its functionality
• Misrepresent StudyFlow as a commercial product or professional service`,
  },
  {
    title: '5. No Warranties',
    content: `StudyFlow is provided "as is" without any warranty of any kind, express or implied. We do not guarantee that the app will be error-free, uninterrupted, or suitable for any particular purpose. As a student project, it may contain bugs or incomplete features.`,
  },
  {
    title: '6. Limitation of Liability',
    content: `To the fullest extent permitted by law, the creators of StudyFlow (Ali Rahimi and Sayed Sayedi) and the University of Europe for Applied Sciences shall not be liable for any loss of data, loss of productivity, or any other damages arising from the use or inability to use this application.`,
  },
  {
    title: '7. Data and Privacy',
    content: `All data entered into StudyFlow — including your name, tasks, goals, study groups, focus session durations, activity log, and streak data — is stored exclusively in your browser's localStorage. We do not collect, transmit, or process your data on any server. Study hours and streak are calculated locally from your usage. For full details, please refer to our Privacy Policy.`,
  },
  {
    title: '8. Intellectual Property',
    content: `The StudyFlow name, logo, and application design are the intellectual property of Ali Rahimi and Sayed Sayedi, created as part of an academic project at the University of Europe for Applied Sciences. Unauthorized commercial use is prohibited.`,
  },
  {
    title: '9. Changes to These Terms',
    content: `We reserve the right to update these terms at any time. Continued use of StudyFlow after any changes constitutes your acceptance of the new terms.`,
  },
  {
    title: '10. Governing Law',
    content: `These terms are governed by the laws of the Federal Republic of Germany. Any disputes shall be subject to the jurisdiction of the courts of Hamburg, Germany.`,
  },
  {
    title: '11. Contact',
    content: `For any questions regarding these terms, contact us at: StudyFlow@startups.de`,
  },
]

export default function Terms({ standalone }) {
  const navigate = useNavigate()

  const content = (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 13, color: 'var(--purple)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>Legal</div>
        <div className="page-title">Terms of Use</div>
        <div className="page-subtitle">Last updated: June 2025</div>
      </div>

      <div className="card" style={{ marginBottom: 16, background: 'var(--purple-dim)', borderColor: 'rgba(108,99,255,0.3)' }}>
        <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--purple)' }}>Short version:</strong> StudyFlow is a student academic project, not a commercial product. Use it for personal productivity. We provide no warranties. All data stays in your browser.
        </div>
      </div>

      {SECTIONS.map((s, i) => (
        <div key={i} className="card" style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>{s.title}</div>
          <div style={{ fontSize: 14, color: 'var(--text-sec)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{s.content}</div>
        </div>
      ))}

      {!standalone && (
        <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
          <button className="btn-secondary" onClick={() => navigate('/settings')}>← Back to Settings</button>
          <button className="btn-secondary" onClick={() => navigate('/app-privacy')}>Privacy Policy →</button>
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
            <button className="btn-secondary" onClick={() => navigate('/app-privacy')}>Privacy Policy</button>
            <button className="btn-secondary" onClick={() => navigate('/app-imprint')}>Imprint</button>
          </div>
        </div>
      </div>
    )
  }

  return <AppLayout>{content}</AppLayout>
}
