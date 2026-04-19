import { useState } from 'react'
import { Header } from './components/Header'
import { DateStrip } from './components/DateStrip'
import { HabitGrid } from './components/HabitGrid'
import { AddHabitModal } from './components/AddHabitModal'
import { BottomNav } from './components/BottomNav'
import { StatsView } from './components/StatsView'
import { useHabits } from './hooks/useHabits'
import { getRecentDates, formatDate } from './store'
import { Tab } from './types'

const DATES = getRecentDates(7)

export default function App() {
  const { habits, log, addHabit, deleteHabit, toggleHabit, totalStreak } = useHabits()
  const [showModal, setShowModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()))
  const [tab, setTab] = useState<Tab>('home')

  return (
    <div className="app">
      <Header totalScore={totalStreak} />

      {tab === 'home' && (
        <main className="main">
          <DateStrip
            dates={DATES}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          <HabitGrid
            habits={habits}
            log={log}
            dates={DATES}
            onToggle={toggleHabit}
            onAddHabit={() => setShowModal(true)}
            onDeleteHabit={deleteHabit}
          />
        </main>
      )}

      {tab === 'stats' && (
        <main className="main">
          <StatsView habits={habits} log={log} />
        </main>
      )}

      {(tab === 'explore' || tab === 'profile') && (
        <main className="main placeholder-view">
          <p>{tab === 'explore' ? '🧭 Explore coming soon' : '👤 Profile coming soon'}</p>
        </main>
      )}

      <BottomNav tab={tab} onTab={setTab} onAdd={() => setShowModal(true)} />

      {showModal && (
        <AddHabitModal
          onAdd={addHabit}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
