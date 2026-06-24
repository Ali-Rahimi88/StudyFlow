import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import ConsentBanner from './components/ConsentBanner'
import Splash       from './pages/Splash'
import Setup        from './pages/Setup'
import Home         from './pages/Home'
import Tasks        from './pages/Tasks'
import Focus        from './pages/Focus'
import Stats        from './pages/Stats'
import Profile      from './pages/Profile'
import Settings     from './pages/Settings'
import EditProfile  from './pages/EditProfile'
import Goals        from './pages/Goals'
import StudyGroups  from './pages/StudyGroups'
import HelpSupport  from './pages/HelpSupport'
import About        from './pages/About'
import Privacy      from './pages/Privacy'
import Terms        from './pages/Terms'
import Imprint      from './pages/Imprint'

function Protected({ children }) {
  const { profile } = useApp()
  if (!profile) return <Navigate to="/setup" replace />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <ConsentBanner />
      <Routes>
        <Route path="/"             element={<Splash />} />
        <Route path="/setup"        element={<Setup />} />
        <Route path="/privacy"      element={<Privacy standalone />} />
        <Route path="/terms"        element={<Terms standalone />} />
        <Route path="/imprint"      element={<Imprint standalone />} />
        <Route path="/home"         element={<Protected><Home /></Protected>} />
        <Route path="/tasks"        element={<Protected><Tasks /></Protected>} />
        <Route path="/focus"        element={<Protected><Focus /></Protected>} />
        <Route path="/stats"        element={<Protected><Stats /></Protected>} />
        <Route path="/profile"      element={<Protected><Profile /></Protected>} />
        <Route path="/settings"     element={<Protected><Settings /></Protected>} />
        <Route path="/edit-profile" element={<Protected><EditProfile /></Protected>} />
        <Route path="/goals"        element={<Protected><Goals /></Protected>} />
        <Route path="/study-groups" element={<Protected><StudyGroups /></Protected>} />
        <Route path="/help"         element={<Protected><HelpSupport /></Protected>} />
        <Route path="/about"        element={<Protected><About /></Protected>} />
        <Route path="/app-privacy"  element={<Protected><Privacy /></Protected>} />
        <Route path="/app-terms"    element={<Protected><Terms /></Protected>} />
        <Route path="/app-imprint"  element={<Protected><Imprint /></Protected>} />
        <Route path="*"             element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}
