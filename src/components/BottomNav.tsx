import { Tab } from '../types'

interface Props {
  tab: Tab
  onTab: (t: Tab) => void
  onAdd: () => void
}

export function BottomNav({ tab, onTab, onAdd }: Props) {
  return (
    <nav className="bottom-nav">
      <button className={`nav-btn${tab === 'stats' ? ' nav-btn--active' : ''}`} onClick={() => onTab('stats')} aria-label="Stats">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      </button>

      <button className={`nav-btn${tab === 'explore' ? ' nav-btn--active' : ''}`} onClick={() => onTab('explore')} aria-label="Explore">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      </button>

      <button className={`nav-btn${tab === 'profile' ? ' nav-btn--active' : ''}`} onClick={() => onTab('profile')} aria-label="Profile">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>

      <button className="fab" onClick={onAdd} aria-label="Add habit">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </nav>
  )
}
