import { STATUS_OPTIONS } from '../data/mockData'

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters = searchTerm.trim() !== '' || statusFilter !== 'All'

  return (
    <div className="search-filter">
      <div className="search-filter__search">
        <svg
          className="search-filter__icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          className="search-filter__input"
          placeholder="Search suppliers, categories, or queries..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search suppliers"
        />
        {searchTerm && (
          <button
            type="button"
            className="search-filter__clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
      <div className="search-filter__status">
        <label htmlFor="status-filter" className="search-filter__label">
          Status
        </label>
        <select
          id="status-filter"
          className="search-filter__select"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <p className="search-filter__results" aria-live="polite">
        {hasActiveFilters
          ? `Showing ${resultCount} of ${totalCount} suppliers`
          : `${totalCount} suppliers`}
      </p>
    </div>
  )
}
