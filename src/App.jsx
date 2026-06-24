import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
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

function Protected({ children }) {
  const { profile } = useApp()
  if (!profile) return <Navigate to="/setup" replace />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/"             element={<Splash />} />
        <Route path="/setup"        element={<Setup />} />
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
        <Route path="*"             element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}
