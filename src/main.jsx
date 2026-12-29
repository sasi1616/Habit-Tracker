import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider, useSelector } from 'react-redux'
import { MotionConfig } from 'framer-motion'
import { store } from './store'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import './index.css'

function App() {
  const user = useSelector((s) => s.auth.current)
  return user ? <Dashboard key={user} user={user} /> : <Auth />
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <MotionConfig reducedMotion="user"><App /></MotionConfig>
    </Provider>
  </React.StrictMode>,
)
