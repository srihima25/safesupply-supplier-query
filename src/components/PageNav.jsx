import Button from './Button'

export default function PageNav({ label, onBack }) {
  return (
    <nav className="page-nav" aria-label="Page navigation">
      <Button variant="ghost" onClick={onBack}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {label}
      </Button>
    </nav>
  )
}
