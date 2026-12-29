import { useState } from 'react'

const COLORS = ['#0f9d76', '#3b6fe0', '#8b5cf6', '#e0527a', '#e8682c',
  '#dc2626', '#eab308', '#0891b2', '#92400e', '#475569']

// Used for both adding and editing a habit
export default function HabitForm({ startName = '', startColor = COLORS[0], buttonText, onSave }) {
  const [name, setName] = useState(startName)
  const [color, setColor] = useState(startColor)

  function handleSubmit(event) {
    event.preventDefault() // stop the page from reloading
    if (name.trim() === '') return
    onSave(name.trim(), color)
    setName('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block font-bold">
        Enter habit
        <input className="field mt-1 font-normal" placeholder="e.g. Read 10 pages" value={name}
          onChange={(e) => setName(e.target.value)} />
      </label>

      <div>
        <p className="mb-1 font-bold">Select color</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button key={c} type="button" aria-label={'Color ' + c} onClick={() => setColor(c)}
              className={c === color ? 'h-7 w-7 rounded-full ring-2 ring-pine ring-offset-2' : 'h-7 w-7 rounded-full'}
              style={{ background: c }} />
          ))}
        </div>
      </div>

      <button className="btn" style={{ backgroundColor: '#3b6fe0' }}>{buttonText}</button>
    </form>
  )
}
