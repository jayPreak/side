export interface Habit {
  id: string
  name: string
  color: string
  createdAt: string
}

export interface HabitLog {
  [habitId: string]: {
    [date: string]: boolean
  }
}

export type Tab = 'home' | 'stats' | 'explore' | 'profile'
