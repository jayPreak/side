import { Habit, HabitLog } from './types'

const HABITS_KEY = 'habits'
const LOG_KEY = 'habit_log'

export function loadHabits(): Habit[] {
  try {
    return JSON.parse(localStorage.getItem(HABITS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits))
}

export function loadLog(): HabitLog {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) || '{}')
  } catch {
    return {}
  }
}

export function saveLog(log: HabitLog): void {
  localStorage.setItem(LOG_KEY, JSON.stringify(log))
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function getRecentDates(count: number): Date[] {
  const dates: Date[] = []
  const today = new Date()
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    dates.push(d)
  }
  return dates
}

export function getStreak(log: HabitLog, habitId: string, upToDate: Date): number {
  let streak = 0
  const d = new Date(upToDate)
  while (true) {
    const key = formatDate(d)
    if (log[habitId]?.[key]) {
      streak++
      d.setDate(d.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}
