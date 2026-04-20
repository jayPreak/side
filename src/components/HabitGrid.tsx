import { useState } from 'react'
import { Habit, HabitLog } from '../types'
import { formatDate, getStreak } from '../store'

function streakColor(streak: number, baseColor: string): string {
  if (streak === 0) return 'transparent'
  // Darken by mixing toward black based on streak length
  if (streak >= 21) return shiftLightness(baseColor, 0.15)
  if (streak >= 14) return shiftLightness(baseColor, 0.25)
  if (streak >= 7) return shiftLightness(baseColor, 0.4)
  if (streak >= 3) return shiftLightness(baseColor, 0.6)
  return shiftLightness(baseColor, 0.8)
}

// Returns color at a given lightness fraction of the hue
function shiftLightness(hex: string, lightFraction: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const nr = Math.round(r * lightFraction)
  const ng = Math.round(g * lightFraction)
  const nb = Math.round(b * lightFraction)
  return `rgb(${nr},${ng},${nb})`
}

interface Props {
  habits: Habit[]
  log: HabitLog
  dates: Date[]
  onToggle: (habitId: string, date: string) => void
  onAddHabit: () => void
  onDeleteHabit: (id: string) => void
}

export function HabitGrid({ habits, log, dates, onToggle, onAddHabit, onDeleteHabit }: Props) {
  const [longPressId, setLongPressId] = useState<string | null>(null)
  const todayStr = formatDate(new Date())

  function countDone(date: Date): number {
    const d = formatDate(date)
    return habits.filter(h => log[h.id]?.[d]).length
  }

  return (
    <div className="habit-grid-wrapper">
      <div className="section-label">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
        HABITS
      </div>

      <div className="habit-grid">
        {/* Habit rows */}
        {habits.map(habit => (
          <div key={habit.id} className="habit-row">
            <div
              className="habit-name"
              onContextMenu={e => { e.preventDefault(); setLongPressId(habit.id) }}
            >
              <span>{habit.name}</span>
              {longPressId === habit.id && (
                <div className="delete-popup">
                  <button className="delete-btn" onClick={() => { onDeleteHabit(habit.id); setLongPressId(null) }}>
                    Delete
                  </button>
                  <button className="cancel-btn" onClick={() => setLongPressId(null)}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
            {dates.map(d => {
              const dateStr = formatDate(d)
              const done = !!log[habit.id]?.[dateStr]
              const isFuture = dateStr > todayStr
              const streak = done ? getStreak(log, habit.id, d) : 0
              const bgColor = done ? streakColor(streak, habit.color) : 'transparent'
              return (
                <button
                  key={dateStr}
                  className={`habit-cell${done ? ' habit-cell--done' : ''}${isFuture ? ' habit-cell--future' : ''}`}
                  style={{ backgroundColor: bgColor }}
                  onClick={() => !isFuture && onToggle(habit.id, dateStr)}
                  disabled={isFuture}
                  aria-label={`${habit.name} ${dateStr} ${done ? 'done' : 'not done'}`}
                />
              )
            })}
          </div>
        ))}

        {/* Footer row */}
        <div className="habit-row habit-row--footer">
          <button className="new-habit-btn" onClick={onAddHabit}>+ new habit</button>
          {dates.map(d => (
            <div key={formatDate(d)} className="day-count">
              {countDone(d) > 0 ? countDone(d) : ''}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
