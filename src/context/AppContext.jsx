import { createContext, useContext, useState, useEffect, useRef } from 'react'

const AppContext = createContext(null)

const DEFAULT_TASKS = [
  { id: 1, name: 'Study Chapter 4 — Marketing', priority: 'high', done: false, subject: 'Marketing', time: '10:00 AM' },
  { id: 2, name: 'Complete Statistics Assignment', priority: 'high', done: false, subject: 'Statistics', time: '12:00 PM' },
  { id: 3, name: 'Review Lecture Notes', priority: 'medium', done: false, subject: 'History', time: '2:00 PM' },
  { id: 4, name: 'Read 20 pages of textbook', priority: 'low', done: true, subject: 'Economics', time: '4:00 PM' },
]

const WEEK = ['M','T','W','T','F','S','S']

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback }
  catch { return fallback }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}
function getMondayKey() {
  const d = new Date(); const day = d.getDay(); const diff = day === 0 ? -6 : 1 - day
  const m = new Date(d); m.setDate(d.getDate() + diff)
  return `${m.getFullYear()}-${String(m.getMonth()+1).padStart(2,'0')}-${String(m.getDate()).padStart(2,'0')}`
}
function computeStreak() {
  const log = load('sf_activity_log', {}); const today = todayKey()
  let streak = 0; let c = new Date(); c.setDate(c.getDate() - 1)
  for (let i = 0; i < 365; i++) {
    const k = `${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,'0')}-${String(c.getDate()).padStart(2,'0')}`
    if (log[k]) { streak++; c.setDate(c.getDate() - 1) } else break
  }
  if (log[today]) streak++
  return streak
}
function computeWeekDots() {
  const log = load('sf_activity_log', {}); const base = new Date(getMondayKey()); const dots = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(base); d.setDate(base.getDate() + i)
    const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    dots.push(!!log[k])
  }
  return dots
}
function computeWeekHours() {
  const h = load('sf_hours_log', {}); const base = new Date(getMondayKey()); const hours = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(base); d.setDate(base.getDate() + i)
    const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    hours.push(Math.round((h[k] || 0) / 60 * 10) / 10)
  }
  return hours
}
function computeTotalHours() {
  const h = load('sf_hours_log', {})
  return Math.round(Object.values(h).reduce((s, m) => s + m, 0) / 60 * 10) / 10
}
function markTodayActive() {
  const log = load('sf_activity_log', {}); const today = todayKey()
  if (!log[today]) { log[today] = true; save('sf_activity_log', log) }
}
function logFocusMinutes(minutes) {
  const h = load('sf_hours_log', {}); const today = todayKey()
  h[today] = (h[today] || 0) + minutes; save('sf_hours_log', h); markTodayActive()
}

export function AppProvider({ children }) {
  const [theme, setTheme]                 = useState(() => load('sf_theme', 'dark'))
  const [tasks, setTasks]                 = useState(() => load('sf_tasks', DEFAULT_TASKS))
  const [notifications, setNotifications] = useState(() => load('sf_notif', true))
  const [timerPref, setTimerPref]         = useState(() => load('sf_timer_pref', 25))
  const [breakDuration, setBreakDuration] = useState(() => load('sf_break', 5))
  const [profile, setProfileState]        = useState(() => load('sf_profile', null))
  const [goals, setGoalsState]            = useState(() => load('sf_goals', []))
  const [groups, setGroupsState]          = useState(() => load('sf_groups', []))

  // live stats
  const [streak, setStreak]         = useState(() => computeStreak())
  const [weekDone, setWeekDone]     = useState(() => computeWeekDots())
  const [studyHours, setStudyHours] = useState(() => computeWeekHours())
  const [totalHours, setTotalHours] = useState(() => computeTotalHours())
  const bestStreak                  = load('sf_best_streak', 0)

  // ── GLOBAL TIMER STATE ─────────────────────────────────────────
  const [timerDur, setTimerDur]       = useState(() => load('sf_timer_dur', 25))
  const [timerSecs, setTimerSecs]     = useState(() => load('sf_timer_secs', 25 * 60))
  const [timerRunning, setTimerRunning] = useState(() => load('sf_timer_running', false))
  const [timerPaused, setTimerPaused]   = useState(() => load('sf_timer_paused', false))
  const [timerDone, setTimerDone]       = useState(false)
  const timerRef = useRef(null)

  // persist timer state
  useEffect(() => { save('sf_timer_dur',     timerDur)     }, [timerDur])
  useEffect(() => { save('sf_timer_secs',    timerSecs)    }, [timerSecs])
  useEffect(() => { save('sf_timer_running', timerRunning) }, [timerRunning])
  useEffect(() => { save('sf_timer_paused',  timerPaused)  }, [timerPaused])

  // the actual countdown — runs globally regardless of which page is shown
  useEffect(() => {
    if (!timerRunning || timerPaused) { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      setTimerSecs(s => {
        if (s <= 1) {
          clearInterval(timerRef.current)
          setTimerRunning(false)
          setTimerDone(true)
          logFocusMinutes(timerDur)
          refreshLiveStats()
          exitFullscreen()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [timerRunning, timerPaused])

  // beforeunload — warn if session running
  useEffect(() => {
    if (!timerRunning || timerPaused) return
    const handler = (e) => { e.preventDefault(); e.returnValue = 'Focus session is active. Are you sure you want to leave?' }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [timerRunning, timerPaused])

  const enterFullscreen = () => {
    const el = document.documentElement
    if (el.requestFullscreen) el.requestFullscreen()
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen()
  }
  const exitFullscreen = () => {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen()
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen()
    }
  }

  const startTimer = (dur) => {
    setTimerDur(dur)
    setTimerSecs(dur * 60)
    setTimerRunning(true)
    setTimerPaused(false)
    setTimerDone(false)
    enterFullscreen()
  }
  const pauseTimer = () => setTimerPaused(p => !p)
  const stopTimer  = () => {
    const elapsed = Math.floor((timerDur * 60 - timerSecs) / 60)
    if (elapsed >= 1) { logFocusMinutes(elapsed); refreshLiveStats() }
    clearInterval(timerRef.current)
    setTimerRunning(false)
    setTimerPaused(false)
    setTimerSecs(timerDur * 60)
    setTimerDone(false)
    exitFullscreen()
  }
  const dismissDone = () => setTimerDone(false)

  // ──────────────────────────────────────────────────────────────

  const refreshLiveStats = () => {
    setStreak(computeStreak()); setWeekDone(computeWeekDots())
    setStudyHours(computeWeekHours()); setTotalHours(computeTotalHours())
  }

  useEffect(() => {
    document.body.className = theme === 'light' ? 'light' : ''
    save('sf_theme', theme)
  }, [theme])

  useEffect(() => { save('sf_tasks', tasks) }, [tasks])
  useEffect(() => { save('sf_goals', goals) }, [goals])
  useEffect(() => { save('sf_groups', groups) }, [groups])
  useEffect(() => { const best = load('sf_best_streak', 0); if (streak > best) save('sf_best_streak', streak) }, [streak])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const setProfile  = (data) => { save('sf_profile', data); setProfileState(data) }

  const addTask    = (name, priority) => setTasks(prev => [{ id: Date.now(), name, priority, done: false, subject: 'General', time: '' }, ...prev])
  const toggleTask = (id) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
      const task    = updated.find(t => t.id === id)
      if (task?.done) { markTodayActive(); setTimeout(refreshLiveStats, 0) }
      return updated
    })
  }
  const deleteTask  = (id) => setTasks(prev => prev.filter(t => t.id !== id))
  const addGoal     = (title, date) => setGoalsState(prev => [{ id: Date.now(), title, date, done: false }, ...prev])
  const toggleGoal  = (id) => setGoalsState(prev => prev.map(g => g.id === id ? { ...g, done: !g.done } : g))
  const deleteGoal  = (id) => setGoalsState(prev => prev.filter(g => g.id !== id))
  const addGroup    = (name, subject, extras = []) => setGroupsState(prev => [{ id: Date.now(), name, subject, members: [profile?.name || 'You', ...extras], created: new Date().toLocaleDateString() }, ...prev])
  const deleteGroup = (id) => setGroupsState(prev => prev.filter(g => g.id !== id))

  const completionRate = tasks.length ? Math.round((tasks.filter(t => t.done).length / tasks.length) * 100) : 0
  const pendingCount   = tasks.filter(t => !t.done).length

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      tasks, addTask, toggleTask, deleteTask,
      streak, bestStreak: Math.max(streak, bestStreak), weekDone, totalHours, studyHours, completionRate, pendingCount,
      notifications, setNotifications,
      timerPref, setTimerPref,
      breakDuration, setBreakDuration,
      profile, setProfile,
      goals, addGoal, toggleGoal, deleteGoal,
      groups, addGroup, deleteGroup,
      // timer
      timerDur, timerSecs, timerRunning, timerPaused, timerDone,
      startTimer, pauseTimer, stopTimer, dismissDone,
      enterFullscreen, exitFullscreen,
      WEEK
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() { return useContext(AppContext) }
