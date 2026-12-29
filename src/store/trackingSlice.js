import { createSlice } from '@reduxjs/toolkit'
import { deleteHabit } from './habitsSlice'

// { habitId: ['2026-12-22', ...] }
const trackingSlice = createSlice({
  name: 'tracking',
  initialState: {},
  reducers: {
    toggleDay(state, { payload: { id, date } }) {
      const days = state[id] || []
      state[id] = days.includes(date) ? days.filter((d) => d !== date) : [...days, date]
    },
  },
  extraReducers: (b) => b.addCase(deleteHabit, (state, { payload }) => { delete state[payload] }),
})
export const { toggleDay } = trackingSlice.actions
export default trackingSlice.reducer
