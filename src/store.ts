import { Habit, HabitLog, ColorName } from './types'

const HABITS_KEY = 'habits_v2'
const LOG_KEY = 'habit_log_v2'
const DIR_KEY = 'habit_direction'

export const COLOR_MAP: Record<ColorName, { bg: string; soft: string; ink: string }> = {
  terracotta: { bg: 'oklch(0.72 0.12 38)',  soft: 'oklch(0.94 0.04 38)',  ink: 'oklch(0.42 0.11 38)' },
  indigo:     { bg: 'oklch(0.55 0.12 265)', soft: 'oklch(0.94 0.03 265)', ink: 'oklch(0.38 0.10 265)' },
  sky:        { bg: 'oklch(0.70 0.10 230)', soft: 'oklch(0.94 0.03 230)', ink: 'oklch(0.42 0.09 230)' },
  olive:      { bg: 'oklch(0.62 0.10 130)', soft: 'oklch(0.94 0.03 130)', ink: 'oklch(0.40 0.09 130)' },
  plum:       { bg: 'oklch(0.55 0.12 340)', soft: 'oklch(0.94 0.03 340)', ink: 'oklch(0.40 0.10 340)' },
  mustard:    { bg: 'oklch(0.74 0.12 85)',  soft: 'oklch(0.94 0.04 85)',  ink: 'oklch(0.42 0.10 85)' },
}

export const COLOR_NAMES: ColorName[] = ['terracotta', 'indigo', 'sky', 'olive', 'plum', 'mustard']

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

export function loadDirection(): string {
  return localStorage.getItem(DIR_KEY) || 'oled'
}

export function saveDirection(dir: string): void {
  localStorage.setItem(DIR_KEY, dir)
}

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function dkey(daysAgo = 0): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

export function dateFor(daysAgo = 0): Date {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d
}

export function getRecentDates(count: number): Date[] {
  return Array.from({ length: count }, (_, i) => dateFor(count - 1 - i))
}

export function isDone(habit: Habit, log: HabitLog, k: string): boolean {
  const v = log?.[habit.id]?.[k] ?? 0
  if (habit.kind === 'count') return v >= habit.target
  return v >= 1
}

export function getProgress(habit: Habit, log: HabitLog, k: string): number {
  const v = log?.[habit.id]?.[k] ?? 0
  if (habit.kind === 'count') return Math.min(1, v / habit.target)
  return v >= 1 ? 1 : 0
}

export function streakFor(habit: Habit, log: HabitLog): number {
  let s = 0
  for (let i = 0; i < 365; i++) {
    if (isDone(habit, log, dkey(i))) s++
    else if (i === 0) continue
    else break
  }
  return s
}

export function completionRate(habit: Habit, log: HabitLog, days = 30): number {
  let done = 0
  for (let i = 0; i < days; i++) if (isDone(habit, log, dkey(i))) done++
  return done / days
}

export const DOW_FULL = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
