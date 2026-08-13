const SUMMARY_ICONS = {
  total: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  pending: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  resolved: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  urgent: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 9v4M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

const cards = [
  { key: 'total', label: 'Total Suppliers', variant: 'neutral' },
  { key: 'pending', label: 'Pending Queries', variant: 'pending' },
  { key: 'resolved', label: 'Resolved Queries', variant: 'resolved' },
  { key: 'urgent', label: 'Urgent Queries', variant: 'urgent' },
]

export default function SummaryCards({ summary }) {
  return (
    <div className="summary-cards">
      {cards.map(({ key, label, variant }) => (
        <article key={key} className={`summary-card summary-card--${variant}`}>
          <div className="summary-card__icon">{SUMMARY_ICONS[key]}</div>
          <div className="summary-card__content">
            <span className="summary-card__value">{summary[key]}</span>
            <span className="summary-card__label">{label}</span>
          </div>
        </article>
      ))}
    </div>
  )
}
