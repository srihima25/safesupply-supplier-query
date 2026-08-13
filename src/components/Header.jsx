export default function Header({ subtitle, onHomeClick }) {
  return (
    <header className="header">
      <div className="header__inner">
        <button
          type="button"
          className="header__brand"
          onClick={onHomeClick}
          aria-label="SafeSupply — go to dashboard"
        >
          <div className="header__logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="currentColor" />
              <path
                d="M8 14l4 4 8-8"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <span className="header__title">SafeSupply</span>
            {subtitle && <span className="header__subtitle">{subtitle}</span>}
          </div>
        </button>
        <div className="header__profile">
          <div className="header__profile-info">
            <span className="header__profile-name">Sarah Chen</span>
            <span className="header__profile-role">QA Manager</span>
          </div>
          <div className="header__avatar" aria-label="Sarah Chen" title="Sarah Chen">
            SC
          </div>
        </div>
      </div>
    </header>
  )
}
