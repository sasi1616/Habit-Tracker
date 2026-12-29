import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { editHabit, deleteHabit, setLongest } from '../store/habitsSlice'
import { toggleDay } from '../store/trackingSlice'
import { currentStreak, longestStreak } from '../dates'
import HabitForm from './HabitForm'

export default function HabitCard({ habit, dates, today }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)

  const done = dates.includes(today)
  const current = currentStreak(dates, today)
  const longest = longestStreak(dates)

  useEffect(() => {
    dispatch(setLongest({ id: habit.id, longest }))
  }, [dispatch, habit.id, longest])

  function handleSave(name, color) {
    dispatch(editHabit({ id: habit.id, name, color }))
    setIsEditing(false)
  }

  function handleDelete() {
    if (window.confirm('Delete this habit and its history?')) {
      dispatch(deleteHabit(habit.id))
    }
  }

  if (isEditing) {
    return (
      <li className="rounded-xl bg-white p-4">
        <HabitForm startName={habit.name} startColor={habit.color} buttonText="Save" onSave={handleSave} />
        <button className="mt-2 underline" onClick={() => setIsEditing(false)}>Cancel</button>
      </li>
    )
  }

  return (
    <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }}
      className="panel border-t-8" style={{ borderTopColor: habit.color }}>
      <h3 className="break-words text-xl font-bold">{habit.name}</h3>

      {/* the key makes the number animate again when it changes */}
      <motion.p className="my-3 rounded-lg bg-mist p-3 text-center font-bold" key={current} initial={{ scale: 1.3 }} animate={{ scale: 1 }}>
        🔥 Current: {current} &nbsp; 🏆 Longest: {longest}
      </motion.p>

      <motion.button whileTap={{ scale: 0.9 }} className="btn w-full"
        animate={{ scale: done ? [1, 1.15, 1] : 1 }}
        style={{ backgroundColor: done ? '#10B3A8' : '#153f35' }}
        onClick={() => dispatch(toggleDay({ id: habit.id, date: today }))}>
        {done ? '✓ Done (undo)' : 'Mark as done'}
      </motion.button>

      <div className="mt-3 flex justify-between text-sm">
        <button className="underline" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="underline" onClick={handleDelete}>Delete</button>
      </div>
    </motion.li>
  )
}
