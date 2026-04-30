import { useState } from 'react'
import { ColorName, HabitKind } from '../types'
import { COLOR_MAP, COLOR_NAMES } from '../store'

interface Props {
  onAdd: (name: string, colorName: ColorName, kind: HabitKind, target: number, unit: string) => void
  onClose: () => void
  dark?: boolean
}

const KIND_OPTIONS: { k: HabitKind; label: string; hint: string }[] = [
  { k: 'check',  label: 'Check',  hint: 'once daily' },
  { k: 'count',  label: 'Count',  hint: 'track a number' },
  { k: 'timed',  label: 'Timed',  hint: 'duration target' },
  { k: 'avoid',  label: 'Avoid',  hint: 'don\'t do it' },
]

export function AddHabitModal({ onAdd, onClose, dark = false }: Props) {
  const [name, setName] = useState('')
  const [colorName, setColorName] = useState<ColorName>('terracotta')
  const [kind, setKind] = useState<HabitKind>('check')
  const [target, setTarget] = useState(1)
  const [unit, setUnit] = useState('')

  const bg = dark ? 'oklch(0.14 0.008 240)' : '#fff'
  const ink = dark ? '#fff' : '#111'
  const muted = dark ? 'oklch(0.60 0.01 240)' : '#999'
  const border = dark ? 'oklch(0.24 0.01 240)' : '#e5e7eb'
  const surface = dark ? 'oklch(0.20 0.01 240)' : '#f9fafb'
  const accent = dark ? 'oklch(0.78 0.18 140)' : 'oklch(0.58 0.14 38)'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed, colorName, kind, target, unit)
    onClose()
  }

  const showTarget = kind === 'count' || kind === 'timed'

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.55)',
        display: 'flex', alignItems: 'flex-end',
        zIndex: 300,
      }}
      onClick={onClose}>
      <div
        style={{
          background: bg, borderRadius: '24px 24px 0 0',
          padding: '28px 24px',
          paddingBottom: 'max(28px, env(safe-area-inset-bottom))',
          width: '100%', maxWidth: 430, margin: '0 auto',
          fontFamily: "'Geist', system-ui, sans-serif",
        }}
        onClick={e => e.stopPropagation()}>

        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: ink }}>New Habit</h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            placeholder="Habit name…"
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
            maxLength={40}
            style={{
              width: '100%', border: `1.5px solid ${border}`,
              borderRadius: 12, padding: '14px 16px', fontSize: 16,
              outline: 'none', marginBottom: 16,
              background: surface, color: ink,
              fontFamily: 'inherit',
            }}
          />

          {/* Kind */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', color: muted, fontWeight: 600, marginBottom: 8 }}>Type</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {KIND_OPTIONS.map(opt => (
                <button
                  key={opt.k}
                  type="button"
                  onClick={() => setKind(opt.k)}
                  style={{
                    flex: 1, padding: '10px 4px', borderRadius: 10,
                    border: `1.5px solid ${kind === opt.k ? accent : border}`,
                    background: kind === opt.k ? `color-mix(in oklch, ${accent} 12%, ${surface})` : surface,
                    color: kind === opt.k ? accent : muted,
                    fontFamily: 'inherit', fontSize: 12, fontWeight: 600,
                    cursor: 'pointer',
                  }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Target (only for count/timed) */}
          {showTarget && (
            <div style={{ marginBottom: 16, display: 'flex', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', color: muted, fontWeight: 600, marginBottom: 8 }}>Target</div>
                <input
                  type="number"
                  min={1}
                  value={target}
                  onChange={e => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
                  style={{
                    width: '100%', border: `1.5px solid ${border}`,
                    borderRadius: 10, padding: '12px 14px', fontSize: 16,
                    outline: 'none', background: surface, color: ink,
                    fontFamily: 'inherit',
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', color: muted, fontWeight: 600, marginBottom: 8 }}>Unit</div>
                <input
                  type="text"
                  placeholder={kind === 'count' ? 'cups, reps…' : 'min'}
                  value={unit}
                  onChange={e => setUnit(e.target.value)}
                  maxLength={10}
                  style={{
                    width: '100%', border: `1.5px solid ${border}`,
                    borderRadius: 10, padding: '12px 14px', fontSize: 16,
                    outline: 'none', background: surface, color: ink,
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>
          )}

          {/* Color */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', color: muted, fontWeight: 600, marginBottom: 8 }}>Color</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {COLOR_NAMES.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColorName(c)}
                  style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: COLOR_MAP[c].bg,
                    border: colorName === c ? `3px solid ${ink}` : '3px solid transparent',
                    outline: colorName === c ? `2.5px solid ${COLOR_MAP[c].bg}` : 'none',
                    outlineOffset: 2,
                    cursor: 'pointer',
                    transform: colorName === c ? 'scale(1.15)' : 'scale(1)',
                    transition: 'transform 0.1s',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: 14, borderRadius: 12,
                border: 'none', background: surface, color: muted,
                fontSize: 16, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'inherit',
              }}>Cancel</button>
            <button
              type="submit"
              disabled={!name.trim()}
              style={{
                flex: 1, padding: 14, borderRadius: 12,
                border: 'none', background: accent, color: dark ? '#000' : '#fff',
                fontSize: 16, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'inherit',
                opacity: !name.trim() ? 0.45 : 1,
              }}>Add</button>
          </div>
        </form>
      </div>
    </div>
  )
}
