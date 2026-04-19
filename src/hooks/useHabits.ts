import { useState, useCallback } from 'react'
import { Habit, HabitLog } from '../types'
import { loadHabits, saveHabits, loadLog, saveLog } from '../store'

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(loadHabits)
  const [log, setLog] = useState<HabitLog>(loadLog)

  const addHabit = useCallback((name: string, color: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      color,
      createdAt: new Date().toISOString(),
    }
    setHabits(prev => {
      const updated = [...prev, newHabit]
      saveHabits(updated)
      return updated
    })
  }, [])

  const deleteHabit = useCallback((id: string) => {
    setHabits(prev => {
      const updated = prev.filter(h => h.id !== id)
      saveHabits(updated)
      return updated
    })
    setLog(prev => {
      const updated = { ...prev }
      delete updated[id]
      saveLog(updated)
      return updated
    })
  }, [])

  const toggleHabit = useCallback((habitId: string, date: string) => {
    setLog(prev => {
      const updated = {
        ...prev,
        [habitId]: {
          ...prev[habitId],
          [date]: !prev[habitId]?.[date],
        },
      }
      saveLog(updated)
      return updated
    })
  }, [])

  const totalStreak = habits.reduce((acc, h) => {
    const today = new Date().toISOString().slice(0, 10)
    const days = Object.keys(log[h.id] || {}).filter(d => d <= today && log[h.id][d])
    return acc + days.length
  }, 0)

  return { habits, log, addHabit, deleteHabit, toggleHabit, totalStreak }
}
