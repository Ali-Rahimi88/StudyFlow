import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const DEFAULT_TASKS = [
  { id: 1, name: 'Study Chapter 4 — Marketing', priority: 'high', done: false, subject: 'Marketing', time: '10:00 AM' },
  { id: 2, name: 'Complete Statistics Assignment', priority: 'high', done: false, subject: 'Statistics', time: '12:00 PM' },
  { id: 3, name: 'Review Lecture Notes', priority: 'medium', done: false, subject: 'History', time: '2:00 PM' },
  { id: 4, name: 'Read 20 pages of textbook', priority: 'low', done: true, subject: 'Economics', time: '4:00 PM' },
]

const WEEK = ['M','T','W','T','F','S','S']

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v !== null ? JSON.parse(v) : fallback
  } catch { return fallback }
}

export function AppProvider({ children }) {
  const [theme, setTheme]                     = useState(() => load('sf_theme', 'dark'))
  const [tasks, setTasks]                     = useState(() => load('sf_tasks', DEFAULT_TASKS))
  const [streak]                              = useState(() => load('sf_streak', 7))
  const [bestStreak]                          = useState(() => load('sf_best_streak', 12))
  const [weekDone]                            = useState(() => load('sf_week', [true,true,true,true,true,true,false]))
  const [totalHours]                          = useState(() => load('sf_hours', 128))
  const [studyHours]                          = useState([3,5,2,6,4,7,1])
  const [notifications, setNotifications]     = useState(() => load('sf_notif', true))
  const [timerPref, setTimerPref]             = useState(() => load('sf_timer_pref', 25))
  const [breakDuration, setBreakDuration]     = useState(() => load('sf_break', 5))
  const [profile, setProfileState]            = useState(() => load('sf_profile', null))
  const [goals, setGoalsState]                = useState(() => load('sf_goals', []))
  const [groups, setGroupsState]              = useState(() => load('sf_groups', []))

  useEffect(() => {
    document.body.className = theme === 'light' ? 'light' : ''
    localStorage.setItem('sf_theme', JSON.stringify(theme))
  }, [theme])

  useEffect(() => { localStorage.setItem('sf_tasks', JSON.stringify(tasks)) }, [tasks])
  useEffect(() => { localStorage.setItem('sf_goals', JSON.stringify(goals)) }, [goals])
  useEffect(() => { localStorage.setItem('sf_groups', JSON.stringify(groups)) }, [groups])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const setProfile = (data) => {
    localStorage.setItem('sf_profile', JSON.stringify(data))
    setProfileState(data)
  }

  const addTask    = (name, priority) => setTasks(prev => [{ id: Date.now(), name, priority, done: false, subject: 'General', time: '' }, ...prev])
  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id))

  const addGoal    = (title, date) => setGoalsState(prev => [{ id: Date.now(), title, date, done: false }, ...prev])
  const toggleGoal = (id) => setGoalsState(prev => prev.map(g => g.id === id ? { ...g, done: !g.done } : g))
  const deleteGoal = (id) => setGoalsState(prev => prev.filter(g => g.id !== id))

  const addGroup    = (name, subject) => setGroupsState(prev => [{ id: Date.now(), name, subject, members: [profile?.name || 'You'], created: new Date().toLocaleDateString() }, ...prev])
  const deleteGroup = (id) => setGroupsState(prev => prev.filter(g => g.id !== id))

  const completionRate = tasks.length ? Math.round((tasks.filter(t => t.done).length / tasks.length) * 100) : 0
  const pendingCount   = tasks.filter(t => !t.done).length

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      tasks, addTask, toggleTask, deleteTask,
      streak, bestStreak, weekDone, totalHours, studyHours, completionRate, pendingCount,
      notifications, setNotifications,
      timerPref, setTimerPref,
      breakDuration, setBreakDuration,
      profile, setProfile,
      goals, addGoal, toggleGoal, deleteGoal,
      groups, addGroup, deleteGroup,
      WEEK
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() { return useContext(AppContext) }
