import { useState } from 'react'
import { useHabits } from './hooks/useHabits'
import { loadDirection, saveDirection } from './store'
import { Direction } from './types'
import { OledApp } from './components/OledApp'
import { EditorialApp } from './components/EditorialApp'
import { GridApp } from './components/GridApp'
import { AddHabitModal } from './components/AddHabitModal'

const DIRECTIONS: { k: Direction; label: string; dark: boolean }[] = [
  { k: 'oled',      label: 'OLED',      dark: true },
  { k: 'editorial', label: 'Editorial', dark: false },
  { k: 'grid',      label: 'Grid',      dark: false },
]

export default function App() {
  const { habits, log, addHabit, deleteHabit, toggleHabit } = useHabits()
  const [direction, setDirection] = useState<Direction>(() => loadDirection() as Direction)
  const [showModal, setShowModal] = useState(false)

  function switchDirection(d: Direction) {
    setDirection(d)
    saveDirection(d)
  }

  const dir = DIRECTIONS.find(d => d.k === direction) ?? DIRECTIONS[0]

  const sharedProps = {
    habits,
    log,
    onToggle: toggleHabit,
    onAdd: () => setShowModal(true),
    onDelete: deleteHabit,
  }

  return (
    <div style={{ height: '100%', background: dir.dark ? '#0a0a0a' : '#E8E6E0', position: 'relative' }}>
      {/* Direction switcher */}
      <div style={{
        position: 'fixed', top: 'max(12px, env(safe-area-inset-top))',
        left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 4,
        background: dir.dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        padding: '4px', borderRadius: 100,
        border: dir.dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.06)',
        zIndex: 200,
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      }}>
        {DIRECTIONS.map(d => (
          <button
            key={d.k}
            onClick={() => switchDirection(d.k)}
            style={{
              padding: '7px 14px', borderRadius: 100, border: 'none',
              background: d.k === direction
                ? dir.dark ? '#fff' : '#1a1a1a'
                : 'transparent',
              color: d.k === direction
                ? dir.dark ? '#000' : '#fff'
                : dir.dark ? 'rgba(255,255,255,0.5)' : '#666',
              font: `500 12px 'Geist', system-ui`,
              letterSpacing: 0.3, cursor: 'pointer',
              transition: 'all .2s',
            }}>
            {d.label}
          </button>
        ))}
      </div>

      {/* App shell — full height below switcher */}
      <div style={{ height: '100%' }}>
        {direction === 'oled'      && <OledApp      {...sharedProps} />}
        {direction === 'editorial' && <EditorialApp {...sharedProps} />}
        {direction === 'grid'      && <GridApp      {...sharedProps} />}
      </div>

      {showModal && (
        <AddHabitModal
          onAdd={addHabit}
          onClose={() => setShowModal(false)}
          dark={dir.dark}
        />
      )}
    </div>
  )
}
