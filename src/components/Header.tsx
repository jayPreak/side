interface Props {
  totalScore: number
}

export function Header({ totalScore }: Props) {
  return (
    <header className="header">
      <button className="icon-btn" aria-label="Settings">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="8" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="14" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="8" cy="18" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </button>

      <div className="logo">
        <div className="logo-grid">
          <div className="logo-sq logo-sq--dark" />
          <div className="logo-sq logo-sq--light" />
          <div className="logo-sq logo-sq--light" />
          <div className="logo-sq logo-sq--dark" />
        </div>
      </div>

      <div className="score-pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
        <span>{totalScore}</span>
      </div>
    </header>
  )
}
