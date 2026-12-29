import { createSlice } from '@reduxjs/toolkit'

const habitsSlice = createSlice({
  name: 'habits',
  initialState: [], // a list of { id, userId, name, color }
  reducers: {
    addHabit(state, action) {
      state.push(action.payload)
    },
    editHabit(state, action) {
      const habit = state.find((h) => h.id === action.payload.id)
      habit.name = action.payload.name
      habit.color = action.payload.color
    },
    // store the longest streak with the habit
    setLongest(state, action) {
      const habit = state.find((h) => h.id === action.payload.id)
      if (habit) habit.longest = action.payload.longest
    },
    deleteHabit(state, action) {
      return state.filter((h) => h.id !== action.payload)
    },
  },
})

export const { addHabit, editHabit, deleteHabit, setLongest } = habitsSlice.actions
export default habitsSlice.reducer
