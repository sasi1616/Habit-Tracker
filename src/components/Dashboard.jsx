import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { logout } from '../store/authSlice'
import { addHabit } from '../store/habitsSlice'
import { unlock, MILESTONES } from '../store/achievementsSlice'
import { longestStreak, useToday } from '../dates'
import HabitForm from './HabitForm'
import HabitCard from './HabitCard'

export default function Dashboard({ user }) {
  const dispatch = useDispatch()
  const today = useToday()
  const allHabits = useSelector((state) => state.habits)
  const tracking = useSelector((state) => state.tracking)
  const achievements = useSelector((state) => state.achievements)
  const [popup, setPopup] = useState('')

  // Only this user's data
  const habits = allHabits.filter((h) => h.userId === user)
  const earned = achievements[user] || {}
  const doneCount = habits.filter((h) => (tracking[h.id] || []).includes(today)).length
  const percent = habits.length === 0 ? 0 : (doneCount / habits.length) * 100

  // Check for new milestones when data changes
  useEffect(() => {
    let best = 0
    let total = 0
    for (const habit of habits) {
      const dates = tracking[habit.id] || []
      best = Math.max(best, longestStreak(dates))
      total = total + dates.length
    }

    const newTitles = []
    for (const milestone of MILESTONES) {
      const reached = milestone.test({ habits: habits.length, best, total })
      if (reached && !earned[milestone.id]) {
        dispatch(unlock({ user, id: milestone.id, date: today }))
        newTitles.push(milestone.title)
      }
    }
    if (newTitles.length > 0) setPopup(newTitles.join(' and '))
  }, [allHabits, tracking, achievements])

  // Hide the popup after 4 seconds
  useEffect(() => {
    if (popup === '') return
    const timer = setTimeout(() => setPopup(''), 4000)
    return () => clearTimeout(timer)
  }, [popup])

  function handleAdd(name, color) {
    dispatch(addHabit({ id: crypto.randomUUID(), userId: user, name, color }))
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <div className="panel flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Hello, {user}</h1>
        <button className="rounded-lg border border-pine/30 px-4 py-2 hover:bg-mist" onClick={() => dispatch(logout())}>Log out</button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 rounded-2xl bg-pine p-6 text-white shadow-md">
        {/* grey circle behind, yellow circle fills on top */}
        <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="12" />
          <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#f2a900" strokeWidth="12"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: percent / 100, opacity: percent === 0 ? 0 : 1 }} />
        </svg>
        <p className="text-xl font-bold">{doneCount} of {habits.length} done today</p>
      </div>

      <div className="panel">
        <HabitForm buttonText="Add habit" onSave={handleAdd} />
      </div>

      {habits.length === 0 && <p className="text-center">No habits yet. Add your first one.</p>}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} dates={tracking[habit.id] || []} today={today} />
        ))}
        </AnimatePresence>
      </ul>

      <section>
        <h2 className="mb-3 text-xl font-bold">Milestones</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {MILESTONES.map((m) => (
            <div key={m.id} className={earned[m.id] ? 'rounded-2xl bg-marigold/30 p-4 text-center' : 'rounded-2xl border-2 border-dashed border-pine/20 p-4 text-center'}>
              <p className="text-3xl">{earned[m.id] ? m.icon : '🔒'}</p>
              <p className="font-bold">{m.title}</p>
              <p className="text-sm">{earned[m.id] ? 'Earned' : 'Locked'}</p>
            </div>
          ))}
        </div>
      </section>

      {popup && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="fixed bottom-[4cm] right-4 rounded-xl bg-marigold p-4 font-bold">
          🎉 {popup}
        </motion.div>
      )}
    </main>
  )
}
