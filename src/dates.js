import { useEffect, useState } from 'react'

// Turns a date into text like "2026-12-22"
export function dateText(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// The date some days before the given one
export function daysBefore(text, count) {
  const date = new Date(text + 'T12:00:00')
  date.setDate(date.getDate() - count)
  return dateText(date)
}

// Count backwards while each day is completed
export function currentStreak(dates, today) {
  let day = today
  if (!dates.includes(day)) day = daysBefore(day, 1) // today is not over yet

  let count = 0
  while (dates.includes(day)) {
    count = count + 1
    day = daysBefore(day, 1)
  }
  return count
}

// Find the longest run of days in a row
export function longestStreak(dates) {
  const sorted = [...dates].sort()
  let longest = 0
  let run = 0

  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && daysBefore(sorted[i], 1) === sorted[i - 1]) {
      run = run + 1
    } else {
      run = 1
    }
    if (run > longest) longest = run
  }
  return longest
}

// Gives today's date and updates it after midnight
export function useToday() {
  const [today, setToday] = useState(dateText(new Date()))

  useEffect(() => {
    const timer = setInterval(() => setToday(dateText(new Date())), 10000)
    return () => clearInterval(timer)
  }, [])

  return today
}
