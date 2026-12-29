import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: { users: {}, current: null },
  reducers: {
    register(state, { payload: { username, salt, hash } }) {
      state.users[username] = { salt, hash }
      state.current = username
    },
    login(state, { payload }) { state.current = payload },
    logout(state) { state.current = null },
  },
})
export const { register, login, logout } = authSlice.actions
export default authSlice.reducer
