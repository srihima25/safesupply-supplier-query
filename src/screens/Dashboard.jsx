import Header from '../components/Header'
import SummaryCards from '../components/SummaryCards'
import SearchFilter from '../components/SearchFilter'
import SupplierTable from '../components/SupplierTable'
import Button from '../components/Button'
import { computeSummary, filterSuppliers } from '../utils/helpers'

export default function Dashboard({
  suppliers,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onRaiseQuery,
  onViewQuery,
  onHomeClick,
}) {
  const summary = computeSummary(suppliers)
  const filtered = filterSuppliers(suppliers, searchTerm, statusFilter)

  return (
    <div className="screen">
      <Header subtitle="Supplier Query Dashboard" onHomeClick={onHomeClick} />

      <main className="main-content">
        <div className="page-intro">
          <div>
            <h2 className="page-intro__title">Supplier Overview</h2>
            <p className="page-intro__text">
              Monitor food safety queries, track compliance status, and follow up with suppliers.
            </p>
          </div>
        </div>

        <SummaryCards summary={summary} />

        <section className="panel">
          <div className="panel__header">
            <div>
              <h3 className="panel__title">All Suppliers</h3>
              <p className="panel__description">
                Search, filter, and manage queries across your supplier network.
              </p>
            </div>
            <Button onClick={() => onRaiseQuery(null)} className="panel__cta">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Raise New Query
            </Button>
          </div>

          <SearchFilter
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
            statusFilter={statusFilter}
            onStatusChange={onStatusChange}
            resultCount={filtered.length}
            totalCount={suppliers.length}
          />

          <SupplierTable
            suppliers={filtered}
            onViewQuery={onViewQuery}
            onRaiseQuery={onRaiseQuery}
          />
        </section>
      </main>
    </div>
  )
}
