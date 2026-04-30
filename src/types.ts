export type HabitKind = 'check' | 'count' | 'timed' | 'avoid'

export type ColorName = 'terracotta' | 'indigo' | 'sky' | 'olive' | 'plum' | 'mustard'

export interface Habit {
  id: string
  name: string
  kind: HabitKind
  target: number
  unit: string
  colorName: ColorName
  createdAt: string
}

// Values are numbers: 0 = not done, 1 = done for check/avoid/timed, 0-N for count
export interface HabitLog {
  [habitId: string]: {
    [date: string]: number
  }
}

export type Direction = 'oled' | 'editorial' | 'grid'

export type Tab = 'home' | 'stats' | 'explore' | 'profile'
