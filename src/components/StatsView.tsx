import { Habit, HabitLog } from '../types'
import { formatDate, getStreak } from '../store'

interface Props {
  habits: Habit[]
  log: HabitLog
}

export function StatsView({ habits, log }: Props) {
  const today = new Date()
  const todayStr = formatDate(today)

  return (
    <div className="stats-view">
      <h2 className="stats-title">Stats</h2>
      {habits.length === 0 && (
        <p className="stats-empty">No habits yet. Add one to get started!</p>
      )}
      {habits.map(h => {
        const streak = getStreak(log, h.id, today)
        const allDone = Object.keys(log[h.id] || {}).filter(d => log[h.id][d] && d <= todayStr)
        const best = calcBestStreak(log, h.id)
        return (
          <div key={h.id} className="stat-card">
            <div className="stat-dot" style={{ backgroundColor: h.color }} />
            <div className="stat-info">
              <span className="stat-name">{h.name}</span>
              <div className="stat-numbers">
                <span>🔥 {streak} day streak</span>
                <span>⭐ {best} best</span>
                <span>✅ {allDone.length} total</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function calcBestStreak(log: HabitLog, habitId: string): number {
  const days = Object.keys(log[habitId] || {})
    .filter(d => log[habitId][d])
    .sort()
  if (days.length === 0) return 0
  let best = 1, cur = 1
  for (let i = 1; i < days.length; i++) {
    const prev = new Date(days[i - 1])
    const curr = new Date(days[i])
    const diff = (curr.getTime() - prev.getTime()) / 86400000
    cur = diff === 1 ? cur + 1 : 1
    if (cur > best) best = cur
  }
  return best
}
