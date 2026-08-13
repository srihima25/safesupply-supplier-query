import Header from '../components/Header'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import Timeline from '../components/Timeline'
import { formatDate, formatDateTime } from '../utils/helpers'

const PRIORITY_CLASS = {
  Low: 'priority--low',
  Medium: 'priority--medium',
  High: 'priority--high',
}

export default function QueryDetails({ query, onBack }) {
  if (!query) {
    return (
      <div className="screen">
        <Header subtitle="Query Details" />
        <main className="main-content main-content--narrow">
          <div className="empty-state">
            <p>Query not found.</p>
            <Button variant="secondary" onClick={onBack}>
              Back to Suppliers
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="screen">
      <Header subtitle="Query Details" />

      <main className="main-content main-content--narrow">
        <div className="back-nav">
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
            Back to Suppliers
          </Button>
        </div>

        <section className="panel">
          <div className="query-details__header">
            <div>
              <span className="query-details__id">{query.id}</span>
              <h2 className="query-details__subject">{query.subject}</h2>
              <p className="query-details__supplier">{query.supplierName}</p>
            </div>
            <StatusBadge status={query.status} size="lg" />
          </div>

          <div className="query-details__meta">
            <div className="meta-item">
              <span className="meta-item__label">Category</span>
              <span className="meta-item__value">{query.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-item__label">Priority</span>
              <span className={`meta-item__value priority-badge ${PRIORITY_CLASS[query.priority]}`}>
                {query.priority}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-item__label">Created</span>
              <span className="meta-item__value">{formatDate(query.createdAt)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-item__label">Last Updated</span>
              <span className="meta-item__value">{formatDateTime(query.lastUpdated)}</span>
            </div>
          </div>

          <div className="query-details__description">
            <h3 className="section-heading">Query Description</h3>
            <p>{query.description}</p>
          </div>
        </section>

        <section className="panel">
          <h3 className="section-heading">Query Timeline</h3>
          <Timeline steps={query.timeline} />
        </section>

        <section className="panel">
          <h3 className="section-heading">Supplier Response</h3>
          {query.supplierResponse ? (
            <div className="response-card">
              <div className="response-card__header">
                <div className="response-card__avatar" aria-hidden="true">
                  {query.supplierName.charAt(0)}
                </div>
                <div>
                  <span className="response-card__name">{query.supplierName}</span>
                  <span className="response-card__date">
                    Responded {formatDateTime(query.timeline.find((t) => t.step === 'Response Received')?.date)}
                  </span>
                </div>
              </div>
              <p className="response-card__body">{query.supplierResponse}</p>
            </div>
          ) : (
            <div className="response-card response-card--empty">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <p>Awaiting supplier response. You will be notified when they reply.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
