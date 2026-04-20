import React from 'react'
import { Habit, HabitLog } from '../types'
import { dkey, isDone, getProgress, streakFor, DOW_FULL, MONTHS, dateFor } from '../store'

const ACCENT = 'oklch(0.58 0.14 38)'
const ACCENT_SOFT = 'oklch(0.93 0.04 38)'
const PAPER = 'oklch(0.985 0.006 80)'
const PAPER_DEEP = 'oklch(0.96 0.01 75)'
const INK = 'oklch(0.22 0.015 60)'
const MUTED = 'oklch(0.52 0.01 60)'

interface Props {
  habits: Habit[]
  log: HabitLog
  onToggle: (habit: Habit, date: string) => void
  onAdd: () => void
  onDelete: (id: string) => void
}

export function EditorialApp({ habits, log, onToggle, onAdd, onDelete }: Props) {
  const today = dkey(0)
  const d = dateFor(0)
  const dayLabel = `${DOW_FULL[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`

  const doneCount = habits.filter(h => isDone(h, log, today)).length
  const pct = habits.length ? doneCount / habits.length : 0

  return (
    <div style={{
      background: PAPER, height: '100%',
      fontFamily: "'Geist', system-ui, sans-serif",
      color: INK, overflow: 'hidden', display: 'flex', flexDirection: 'column',
      paddingTop: 'max(54px, env(safe-area-inset-top))',
    }}>
      {/* Header */}
      <div style={{ padding: '16px 24px 20px' }}>
        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 2.2, color: MUTED, fontWeight: 600 }}>
          {dayLabel}
        </div>
        <h1 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 52, fontWeight: 400, lineHeight: 1.02,
          letterSpacing: -1.2, marginTop: 6, color: INK,
        }}>
          Today,<br />
          <span style={{ fontStyle: 'italic', color: ACCENT }}>gently.</span>
        </h1>

        {/* Progress line */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{
            fontFamily: "'Geist Mono', ui-monospace, monospace",
            fontSize: 14, fontWeight: 500, color: INK,
          }}>{doneCount}/{habits.length}</span>
          <span style={{ fontSize: 13, color: MUTED }}>completed</span>
          <div style={{ flex: 1, height: 2, background: PAPER_DEEP, borderRadius: 2, marginLeft: 8 }}>
            <div style={{
              width: `${pct * 100}%`, height: '100%', background: ACCENT,
              borderRadius: 2, transition: 'width .3s ease',
            }} />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '4px 16px 120px',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        {habits.map(h => (
          <EditorialCard
            key={h.id}
            habit={h}
            log={log}
            today={today}
            onToggle={() => onToggle(h, today)}
            onDelete={() => onDelete(h.id)}
          />
        ))}

        <button
          onClick={onAdd}
          style={{
            marginTop: 4, padding: '18px 20px', borderRadius: 18,
            border: `1px dashed oklch(0.82 0.02 60)`, background: 'transparent',
            textAlign: 'left', color: MUTED, fontFamily: 'inherit',
            fontSize: 14, cursor: 'pointer', display: 'flex',
            alignItems: 'center', gap: 10,
          }}>
          <span style={{ fontSize: 18, color: ACCENT, lineHeight: 1 }}>+</span>
          <span>Add a new practice</span>
        </button>

        <div style={{
          textAlign: 'center', color: MUTED, fontSize: 11, marginTop: 14,
          fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
        }}>
          small things, done often.
        </div>
      </div>

      <EditorialBottomNav />
    </div>
  )
}

function EditorialCard({ habit, log, today, onToggle, onDelete }: {
  habit: Habit; log: HabitLog; today: string
  onToggle: () => void; onDelete: () => void
}) {
  const [longPress, setLongPress] = React.useState(false)
  const done = isDone(habit, log, today)
  const p = getProgress(habit, log, today)
  const streak = streakFor(habit, log)
  const val = log?.[habit.id]?.[today] ?? 0
  const spark = Array.from({ length: 5 }, (_, i) => isDone(habit, log, dkey(4 - i)))

  return (
    <div
      onClick={() => { if (longPress) return; onToggle() }}
      onContextMenu={e => { e.preventDefault(); setLongPress(true) }}
      style={{
        position: 'relative', padding: '18px 20px',
        background: done ? ACCENT_SOFT : 'oklch(0.99 0.004 80)',
        border: done ? `1px solid ${ACCENT}` : `1px solid oklch(0.91 0.01 70)`,
        borderRadius: 20, cursor: 'pointer',
        transition: 'all .25s ease',
      }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        {/* Check circle */}
        <div style={{
          width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
          border: `1.5px solid ${done ? ACCENT : 'oklch(0.80 0.01 60)'}`,
          background: done ? ACCENT : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all .2s', marginTop: 2,
        }}>
          {done && (
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M2 7l3 3 7-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
            <div style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 24, fontWeight: 400, letterSpacing: -0.4, color: INK,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0, flex: 1,
            }}>{habit.name}</div>
            {streak > 1 && (
              <div style={{
                fontFamily: "'Geist Mono', monospace", fontSize: 11,
                color: done ? ACCENT : MUTED, letterSpacing: 0.5, fontWeight: 500,
                whiteSpace: 'nowrap', flexShrink: 0,
              }}>
                {streak}d
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 10 }}>
            <div style={{ fontSize: 12, color: MUTED, letterSpacing: 0.2, flex: 1, minWidth: 0 }}>
              {habit.kind === 'count' && `${val} of ${habit.target} ${habit.unit}`}
              {habit.kind === 'timed' && `${habit.target} ${habit.unit} target`}
              {habit.kind === 'check' && (done ? 'complete' : 'not yet')}
              {habit.kind === 'avoid' && (done ? 'held the line' : 'in progress')}
            </div>
            <div style={{ display: 'flex', gap: 3, alignItems: 'center', flexShrink: 0 }}>
              {spark.map((s, i) => (
                <div key={i} style={{
                  width: 5, height: 5, borderRadius: '50%',
                  background: s ? ACCENT : PAPER_DEEP,
                  opacity: s ? (0.35 + i * 0.12) : 1,
                }} />
              ))}
            </div>
          </div>

          {habit.kind === 'count' && (
            <div style={{ marginTop: 10, height: 3, background: PAPER_DEEP, borderRadius: 2 }}>
              <div style={{
                width: `${p * 100}%`, height: '100%', background: ACCENT,
                borderRadius: 2, transition: 'width .3s',
              }} />
            </div>
          )}
        </div>
      </div>

      {longPress && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: 'absolute', right: 12, bottom: 12,
            display: 'flex', gap: 6,
          }}>
          <button
            onClick={() => { onDelete(); setLongPress(false) }}
            style={{
              padding: '6px 12px', borderRadius: 8, border: 'none',
              background: '#ef4444', color: '#fff', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>Delete</button>
          <button
            onClick={() => setLongPress(false)}
            style={{
              padding: '6px 12px', borderRadius: 8,
              border: `1px solid oklch(0.82 0.02 60)`,
              background: 'transparent', color: MUTED, fontSize: 12,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>Cancel</button>
        </div>
      )}
    </div>
  )
}

function EditorialBottomNav() {
  const items = ['Today', 'Arc', 'Notes', 'You']
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      padding: 'max(18px, env(safe-area-inset-bottom)) 16px 30px',
      background: PAPER,
      borderTop: `1px solid oklch(0.91 0.01 70)`,
      display: 'flex', justifyContent: 'space-around',
    }}>
      {items.map((label, i) => (
        <button key={label} style={{
          background: 'none', border: 'none', padding: '8px 14px',
          fontFamily: "'Instrument Serif', serif", fontStyle: i === 0 ? 'italic' : 'normal',
          fontSize: 16, color: i === 0 ? ACCENT : MUTED, cursor: 'pointer',
        }}>{label}</button>
      ))}
    </div>
  )
}
