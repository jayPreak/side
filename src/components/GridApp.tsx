import React from 'react'
import { Habit, HabitLog } from '../types'
import { dkey, dateFor, isDone, getProgress, streakFor, completionRate, COLOR_MAP } from '../store'

const PAPER = '#FAFAF7'
const INK = 'oklch(0.22 0.015 60)'
const MUTED = 'oklch(0.56 0.01 60)'
const LINE = 'oklch(0.92 0.005 70)'

interface Props {
  habits: Habit[]
  log: HabitLog
  onToggle: (habit: Habit, date: string) => void
  onAdd: () => void
  onDelete: (id: string) => void
}

export function GridApp({ habits, log, onToggle, onAdd, onDelete }: Props) {
  const [weeks, setWeeks] = React.useState(3)
  const days = weeks * 7
  const dates = Array.from({ length: days }, (_, i) => dateFor(days - 1 - i))
  const todayKey = dkey(0)

  const doneToday = habits.filter(h => isDone(h, log, todayKey)).length
  const best = habits.length ? Math.max(0, ...habits.map(h => streakFor(h, log))) : 0
  const rate = habits.length
    ? Math.round(habits.reduce((a, h) => a + completionRate(h, log, 30), 0) / habits.length * 100)
    : 0

  return (
    <div style={{
      background: PAPER, height: '100%',
      fontFamily: "'Geist', system-ui, sans-serif",
      color: INK, display: 'flex', flexDirection: 'column',
      paddingTop: 'max(54px, env(safe-area-inset-top))',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px 8px' }}>
        <div>
          <div style={{
            fontSize: 10, textTransform: 'uppercase', letterSpacing: 2,
            color: MUTED, fontWeight: 600, fontFamily: "'Geist Mono', monospace",
          }}>
            {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.5, marginTop: 2 }}>Grid</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[3, 5, 8].map(w => (
            <button key={w} onClick={() => setWeeks(w)} style={{
              padding: '6px 10px', border: 'none', borderRadius: 8,
              background: weeks === w ? INK : 'transparent',
              color: weeks === w ? PAPER : MUTED,
              fontFamily: "'Geist Mono', monospace", fontSize: 11,
              cursor: 'pointer', fontWeight: 500,
            }}>{w}w</button>
          ))}
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'flex', padding: '12px 20px 14px', borderBottom: `1px solid ${LINE}` }}>
        <StatCell n={`${doneToday}/${habits.length}`} label="Today" />
        <div style={{ width: 1, background: LINE }} />
        <StatCell n={`${best}d`} label="Best streak" />
        <div style={{ width: 1, background: LINE }} />
        <StatCell n={`${rate}%`} label="30-day avg" />
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflow: 'auto', padding: '4px 12px 120px' }}>
        <div style={{
          background: 'oklch(0.99 0.003 80)',
          border: `1px solid ${LINE}`, borderRadius: 18, padding: '14px 10px 10px',
          marginTop: 4,
        }}>
          {/* Day-of-week header */}
          <div style={{ display: 'flex', paddingLeft: 10, paddingRight: 4, marginBottom: 8, gap: 2 }}>
            {dates.map((d, i) => {
              const isToday = d.toDateString() === new Date().toDateString()
              const isWeekStart = d.getDay() === 1
              const showLabel = i === 0 || isWeekStart
              return (
                <div key={i} style={{
                  flex: 1, textAlign: 'center',
                  fontFamily: "'Geist Mono', monospace", fontSize: 9,
                  color: isToday ? INK : MUTED,
                  fontWeight: isToday ? 600 : 400,
                  letterSpacing: 0.3,
                  opacity: showLabel || isToday ? 1 : 0,
                }}>
                  {isToday ? 'TDY' : `${d.getDate()}`.padStart(2, '0')}
                </div>
              )
            })}
          </div>

          {/* Habit rows */}
          {habits.map(h => (
            <GridRow
              key={h.id}
              habit={h}
              log={log}
              dates={dates}
              onCell={d => onToggle(h, d.toISOString().slice(0, 10))}
              onDelete={() => onDelete(h.id)}
            />
          ))}

          {/* Footer / add button */}
          <div style={{ display: 'flex', alignItems: 'center', paddingTop: 10, borderTop: `1px dashed ${LINE}`, marginTop: 4 }}>
            <button
              onClick={onAdd}
              style={{
                width: 96, padding: '6px 10px', fontSize: 11, fontWeight: 500,
                background: 'transparent', border: `1px solid ${LINE}`,
                borderRadius: 8, color: MUTED, cursor: 'pointer',
                fontFamily: 'inherit', letterSpacing: 0.2,
              }}>+ new</button>
            <div style={{ flex: 1, display: 'flex', gap: 2, paddingLeft: 6 }}>
              {dates.map((d, i) => {
                const k = d.toISOString().slice(0, 10)
                const count = habits.reduce((a, h) => a + (isDone(h, log, k) ? 1 : 0), 0)
                const isToday = d.toDateString() === new Date().toDateString()
                return (
                  <div key={i} style={{
                    flex: 1, textAlign: 'center',
                    fontFamily: "'Geist Mono', monospace", fontSize: 10,
                    color: count === habits.length && habits.length > 0 ? INK : MUTED,
                    fontWeight: isToday ? 600 : 400,
                    paddingTop: 6,
                  }}>{count || '·'}</div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex', gap: 6, alignItems: 'center',
          justifyContent: 'flex-end', marginTop: 14, paddingRight: 4,
          fontFamily: "'Geist Mono', monospace", fontSize: 9, color: MUTED,
          letterSpacing: 0.4,
        }}>
          LESS
          {[0.15, 0.4, 0.7, 1].map((o, i) => (
            <div key={i} style={{
              width: 10, height: 10, borderRadius: 2,
              background: `oklch(0.55 0.12 38 / ${o})`,
            }} />
          ))}
          MORE
        </div>
      </div>

      <GridBottomNav />
    </div>
  )
}

function StatCell({ n, label }: { n: string; label: string }) {
  return (
    <div style={{ flex: 1, padding: '0 4px' }}>
      <div style={{
        fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 500,
        letterSpacing: -0.5, color: INK, lineHeight: 1,
      }}>{n}</div>
      <div style={{ fontSize: 10, color: MUTED, letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 4, fontWeight: 500 }}>
        {label}
      </div>
    </div>
  )
}

function GridRow({ habit, log, dates, onCell, onDelete }: {
  habit: Habit; log: HabitLog; dates: Date[]
  onCell: (d: Date) => void; onDelete: () => void
}) {
  const [longPress, setLongPress] = React.useState(false)
  const c = COLOR_MAP[habit.colorName]

  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', padding: '6px 0',
        borderBottom: `1px solid ${LINE}`, position: 'relative',
      }}
      onContextMenu={e => { e.preventDefault(); setLongPress(true) }}>
      <div style={{ width: 96, paddingRight: 8, flexShrink: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: INK, letterSpacing: -0.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {habit.name}
        </div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, color: MUTED, letterSpacing: 0.5, marginTop: 1 }}>
          {streakFor(habit, log)}d · {Math.round(completionRate(habit, log, 30) * 100)}%
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', gap: 2 }}>
        {dates.map((d, i) => {
          const k = d.toISOString().slice(0, 10)
          const p = getProgress(habit, log, k)
          const isFuture = d > new Date()
          const isToday = d.toDateString() === new Date().toDateString()
          return (
            <button key={i} onClick={() => !isFuture && onCell(d)} style={{
              flex: 1, aspectRatio: '1', minWidth: 0,
              border: 'none', padding: 0, cursor: isFuture ? 'default' : 'pointer',
              borderRadius: 2,
              background: isFuture
                ? 'oklch(0.97 0.003 80)'
                : p > 0
                  ? `color-mix(in oklch, ${c?.bg ?? 'oklch(0.55 0.12 38)'} ${Math.max(15, p * 100)}%, oklch(0.97 0.003 80))`
                  : 'oklch(0.97 0.003 80)',
              outline: isToday ? `1.5px solid ${c?.bg ?? 'oklch(0.55 0.12 38)'}` : 'none',
              outlineOffset: isToday ? -1 : 0,
              opacity: isFuture ? 0.4 : 1,
              transition: 'all .15s',
            }} />
          )
        })}
      </div>

      {longPress && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
            display: 'flex', gap: 6, zIndex: 10,
            background: PAPER, padding: '4px 8px', borderRadius: 8,
            border: `1px solid ${LINE}`,
          }}>
          <button
            onClick={() => { onDelete(); setLongPress(false) }}
            style={{
              padding: '4px 10px', borderRadius: 6, border: 'none',
              background: '#ef4444', color: '#fff', fontSize: 11, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>Delete</button>
          <button
            onClick={() => setLongPress(false)}
            style={{
              padding: '4px 10px', borderRadius: 6, border: `1px solid ${LINE}`,
              background: 'transparent', color: MUTED, fontSize: 11,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>Cancel</button>
        </div>
      )}
    </div>
  )
}

function GridBottomNav() {
  const items = ['Grid', 'Today', 'Stats', 'Settings']
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: PAPER, borderTop: `1px solid ${LINE}`,
      padding: `10px 0 max(28px, env(safe-area-inset-bottom))`,
      display: 'flex', justifyContent: 'space-around',
    }}>
      {items.map((t, i) => (
        <button key={t} style={{
          background: 'none', border: 'none', padding: '6px 12px',
          fontFamily: "'Geist Mono', monospace", fontSize: 10,
          letterSpacing: 1.5, textTransform: 'uppercase',
          color: i === 0 ? INK : MUTED, cursor: 'pointer',
          fontWeight: i === 0 ? 600 : 500,
          borderTop: i === 0 ? `1.5px solid ${INK}` : '1.5px solid transparent',
          marginTop: -11, paddingTop: 17,
        }}>{t}</button>
      ))}
    </div>
  )
}
