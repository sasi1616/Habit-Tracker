import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { register, login } from '../store/authSlice'

const hashPassword = async (password, salt) => {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + password))
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

export default function Auth() {
  const users = useSelector((s) => s.auth.users)
  const dispatch = useDispatch()
  const [isNew, setIsNew] = useState(false)
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const username = form.username.trim().toLowerCase()
    const account = Object.hasOwn(users, username) ? users[username] : null
    if (isNew) {
      if (username.length < 3 || form.password.length < 6) return setError('Use at least 3 characters for the username and 6 for the password.')
      if (account || username in {}) return setError('That username is unavailable. Try another.')
      const salt = crypto.randomUUID()
      dispatch(register({ username, salt, hash: await hashPassword(form.password, salt) }))
    } else {
      if (!account || (await hashPassword(form.password, account.salt)) !== account.hash) return setError('Username or password is incorrect.')
      dispatch(login(username))
    }
  }

  const input = (name, type) => (
    <label className="block text-sm font-bold capitalize">{name}
      <input className="field mt-1 text-base font-normal" type={type} required value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </label>
  )

  return (
    <div className="flex min-h-screen items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: "url('/login-bg.jpg'), linear-gradient(135deg, #153f35, #0f9d76)" }}>
      <main className="w-full max-w-sm rounded-3xl bg-white/95 p-8 shadow-2xl">
        <h1 className="text-center text-3xl font-bold">🌱 Habit Tracker</h1>
        <p className="mb-6 mt-1 text-center">{isNew ? 'Create your account' : 'Welcome back'}</p>
        <form onSubmit={submit} className="space-y-4">
          {input('username', 'text')}
          {input('password', 'password')}
          {error && <p role="alert" className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
          <button className="btn w-full">{isNew ? 'Create account' : 'Log in'}</button>
        </form>
        <button className="mt-4 w-full text-sm underline" onClick={() => { setIsNew(!isNew); setError('') }}>
          {isNew ? 'I already have an account' : 'Create a new account'}
        </button>
      </main>
    </div>
  )
}
