import { useState, useCallback } from 'react'
import { Habit, HabitLog, HabitKind, ColorName } from '../types'
import { loadHabits, saveHabits, loadLog, saveLog } from '../store'

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(loadHabits)
  const [log, setLog] = useState<HabitLog>(loadLog)

  const addHabit = useCallback((
    name: string,
    colorName: ColorName,
    kind: HabitKind = 'check',
    target = 1,
    unit = ''
  ) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      kind,
      target,
      unit,
      colorName,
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

  const toggleHabit = useCallback((habit: Habit, date: string) => {
    setLog(prev => {
      const cur = prev?.[habit.id]?.[date] ?? 0
      let next: number
      if (habit.kind === 'count') {
        next = cur >= habit.target ? 0 : cur + 1
      } else {
        next = cur ? 0 : 1
      }
      const updated = {
        ...prev,
        [habit.id]: { ...(prev[habit.id] || {}), [date]: next },
      }
      saveLog(updated)
      return updated
    })
  }, [])

  return { habits, log, addHabit, deleteHabit, toggleHabit }
}
