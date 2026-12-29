import { createSlice } from '@reduxjs/toolkit'

export const MILESTONES = [
  { id: 'first', icon: '🌱', title: 'First habit created', test: (s) => s.habits >= 1 },
  { id: 'week', icon: '🔥', title: 'Reached a 7-day streak', test: (s) => s.best >= 7 },
  { id: 'fifty', icon: '🏆', title: 'Completed 50 habits total', test: (s) => s.total >= 50 },
]

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState: {},
  reducers: {
    unlock(state, { payload: { user, id, date } }) {
      state[user] ||= {}
      state[user][id] ||= date
    },
  },
})
export const { unlock } = achievementsSlice.actions
export default achievementsSlice.reducer
