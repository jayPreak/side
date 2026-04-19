import { formatDate } from '../store'

const DAY_ABBR = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

interface Props {
  dates: Date[]
  selectedDate: string
  onSelectDate: (date: string) => void
}

export function DateStrip({ dates, selectedDate, onSelectDate }: Props) {
  const todayStr = formatDate(new Date())

  return (
    <div className="date-strip">
      {dates.map(d => {
        const str = formatDate(d)
        const isToday = str === todayStr
        const isSelected = str === selectedDate
        return (
          <button
            key={str}
            className={`date-cell${isSelected ? ' date-cell--selected' : ''}${isToday ? ' date-cell--today' : ''}`}
            onClick={() => onSelectDate(str)}
          >
            <span className="date-day">{DAY_ABBR[d.getDay()]}</span>
            <span className="date-num">{d.getDate()}</span>
          </button>
        )
      })}
    </div>
  )
}
