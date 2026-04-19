import { useState } from 'react'

const PRESET_COLORS = [
  '#22c55e', '#16a34a', '#86efac',
  '#3b82f6', '#8b5cf6', '#ec4899',
  '#f97316', '#eab308', '#ef4444',
]

interface Props {
  onAdd: (name: string, color: string) => void
  onClose: () => void
}

export function AddHabitModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#22c55e')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed, color)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 className="modal-title">New Habit</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="modal-input"
            type="text"
            placeholder="Habit name…"
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
            maxLength={40}
          />
          <div className="color-picker">
            {PRESET_COLORS.map(c => (
              <button
                key={c}
                type="button"
                className={`color-swatch${color === c ? ' color-swatch--selected' : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                aria-label={c}
              />
            ))}
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--primary" disabled={!name.trim()}>Add</button>
          </div>
        </form>
      </div>
    </div>
  )
}
