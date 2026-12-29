import { combineReducers, configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import habits from './habitsSlice'
import tracking from './trackingSlice'
import achievements from './achievementsSlice'

const KEY = 'habit-tracker-v1'
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || undefined } catch { return undefined }
}

export const store = configureStore({
  reducer: combineReducers({ auth, habits, tracking, achievements }),
  preloadedState: load(),
})

store.subscribe(() => {
  try { localStorage.setItem(KEY, JSON.stringify(store.getState())) } catch (e) { console.warn('Could not save', e) }
})

// Keep multiple open tabs from overwriting each other.
window.addEventListener('storage', (e) => { if (e.key === KEY) location.reload() })
