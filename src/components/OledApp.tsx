import React from 'react'
import { Habit, HabitLog } from '../types'
import { dkey, dateFor, isDone, getProgress, streakFor, DOW_FULL, MONTHS, COLOR_MAP } from '../store'

const ACCENT = 'oklch(0.78 0.18 140)'
const BG = '#000'
const SURFACE = 'oklch(0.14 0.008 240)'
const INK = '#fff'
const MUTED = 'oklch(0.60 0.01 240)'
const DIM = 'oklch(0.35 0.01 240)'

interface Props {
  habits: Habit[]
  log: HabitLog
  onToggle: (habit: Habit, date: string) => void
  onAdd: () => void
  onDelete: (id: string) => void
}

export function OledApp({ habits, log, onToggle, onAdd, onDelete }: Props) {
  const today = dkey(0)
  const d = dateFor(0)
  const doneCount = habits.filter(h => isDone(h, log, today)).length
  const ringP = habits.length ? doneCount / habits.length : 0

  return (
    <div style={{
      background: BG, height: '100%',
      fontFamily: "'Geist', system-ui, sans-serif",
      color: INK, display: 'flex', flexDirection: 'column',
      paddingTop: 'max(54px, env(safe-area-inset-top))',
      overflow: 'hidden',
    }}>
      {/* Hero */}
      <div style={{ padding: '20px 24px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{
              fontSize: 10, letterSpacing: 3, color: MUTED,
              fontFamily: "'Geist Mono', monospace", fontWeight: 500,
            }}>
              {DOW_FULL[d.getDay()].toUpperCase()}&nbsp;·&nbsp;{MONTHS[d.getMonth()].toUpperCase()}&nbsp;{d.getDate()}
            </div>
            <div style={{
              fontSize: 56, fontWeight: 500, letterSpacing: -2.5,
              marginTop: 6, lineHeight: 1, display: 'flex', alignItems: 'baseline', gap: 8,
            }}>
              <span style={{ color: ACCENT, fontFamily: "'Geist Mono', monospace" }}>
                {doneCount}
              </span>
              <span style={{ color: DIM, fontSize: 28, fontFamily: "'Geist Mono', monospace" }}>
                /{habits.length}
              </span>
            </div>
            <div style={{ fontSize: 13, color: MUTED, marginTop: 6, letterSpacing: 0.1 }}>
              {doneCount === habits.length && habits.length > 0
                ? 'a complete day.'
                : doneCount === 0
                  ? habits.length > 0 ? `${habits.length} things. start one.` : 'add a habit below.'
                  : `${habits.length - doneCount} to go.`}
            </div>
          </div>
          <OledRing p={ringP} accent={ACCENT} dim={DIM} size={72} />
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflow: 'auto', padding: '10px 16px 120px' }}>
        {habits.map(h => (
          <OledRow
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
            width: '100%', marginTop: 10, padding: '18px 20px',
            background: 'transparent', border: `1px dashed ${DIM}`,
            borderRadius: 16, color: MUTED, fontFamily: 'inherit', fontSize: 13,
            letterSpacing: 0.2, cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
          <span style={{ color: ACCENT, fontSize: 16, lineHeight: 1 }}>+</span>
          new habit
        </button>
      </div>

      <OledBottomNav />
    </div>
  )
}

function OledRing({ p, accent, dim, size = 72, stroke = 5 }: {
  p: number; accent: string; dim: string; size?: number; stroke?: number
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke={dim} strokeWidth={stroke} fill="none" strokeOpacity="0.4" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke={accent} strokeWidth={stroke} fill="none"
        strokeDasharray={c} strokeDashoffset={c - p * c} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset .4s ease' }} />
    </svg>
  )
}

function OledRow({ habit, log, today, onToggle, onDelete }: {
  habit: Habit; log: HabitLog; today: string
  onToggle: () => void; onDelete: () => void
}) {
  const [longPress, setLongPress] = React.useState(false)
  const done = isDone(habit, log, today)
  const p = getProgress(habit, log, today)
  const streak = streakFor(habit, log)
  const val = log?.[habit.id]?.[today] ?? 0
  const c = COLOR_MAP[habit.colorName]

  const ringAccent = done ? ACCENT : (c?.bg ?? 'oklch(0.65 0.01 240)')

  return (
    <div
      onClick={() => { if (longPress) return; onToggle() }}
      onContextMenu={e => { e.preventDefault(); setLongPress(true) }}
      style={{
        padding: '14px 16px', marginBottom: 8,
        background: done ? `color-mix(in oklch, ${ACCENT} 10%, ${SURFACE})` : SURFACE,
        border: `1px solid ${done ? `color-mix(in oklch, ${ACCENT} 50%, transparent)` : 'transparent'}`,
        borderRadius: 14, cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 14,
        transition: 'all .25s', position: 'relative',
      }}>
      <OledRing p={p} accent={ringAccent} dim={DIM} size={40} stroke={3} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <div style={{
            fontSize: 15, fontWeight: 500, letterSpacing: -0.2,
            color: INK, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{habit.name}</div>
          {streak > 0 && (
            <div style={{
              fontFamily: "'Geist Mono', monospace", fontSize: 11,
              color: done ? ACCENT : MUTED, fontWeight: 500,
              letterSpacing: 0.4, whiteSpace: 'nowrap', flexShrink: 0,
            }}>
              {streak}d ↑
            </div>
          )}
        </div>
        <div style={{ fontSize: 11, color: MUTED, letterSpacing: 0.1, marginTop: 4 }}>
          {habit.kind === 'count' && `${val}/${habit.target} ${habit.unit}`}
          {habit.kind === 'timed' && `${habit.target} ${habit.unit}`}
          {habit.kind === 'check' && (done ? 'done' : 'tap to log')}
          {habit.kind === 'avoid' && (done ? 'held' : 'in progress')}
        </div>
      </div>

      {longPress && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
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
              padding: '6px 12px', borderRadius: 8, border: `1px solid ${DIM}`,
              background: 'transparent', color: MUTED, fontSize: 12,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>Cancel</button>
        </div>
      )}
    </div>
  )
}

function OledBottomNav() {
  const items = [
    { k: 'home', label: 'Home', on: true },
    { k: 'stats', label: 'Stats' },
    { k: 'you', label: 'You' },
  ]
  return (
    <div style={{
      position: 'absolute', bottom: 'max(20px, env(safe-area-inset-bottom))',
      left: '50%', transform: 'translateX(-50%)',
      background: SURFACE, borderRadius: 100,
      padding: '6px', display: 'flex', gap: 2,
      border: '1px solid oklch(0.24 0.01 240)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
    }}>
      {items.map(i => (
        <button key={i.k} style={{
          padding: '10px 18px', borderRadius: 100, border: 'none',
          background: i.on ? ACCENT : 'transparent',
          color: i.on ? '#000' : MUTED, fontFamily: 'inherit',
          fontSize: 13, fontWeight: i.on ? 600 : 500, cursor: 'pointer',
          letterSpacing: 0.1,
        }}>{i.label}</button>
      ))}
    </div>
  )
}
