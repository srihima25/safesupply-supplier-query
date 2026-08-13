import StatusBadge from './StatusBadge'
import Button from './Button'
import { formatDate } from '../utils/helpers'

export default function SupplierTable({ suppliers, onViewQuery, onRaiseQuery }) {
  if (suppliers.length === 0) {
    return (
      <div className="empty-state">
        <p>No suppliers match your search criteria.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="supplier-table">
        <thead>
          <tr>
            <th scope="col">Supplier Name</th>
            <th scope="col">Category</th>
            <th scope="col">Last Query</th>
            <th scope="col">Query Status</th>
            <th scope="col">Last Updated</th>
            <th scope="col">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier.id}>
              <td data-label="Supplier Name">
                <span className="supplier-table__name">{supplier.name}</span>
              </td>
              <td data-label="Category">
                <span className="category-pill">{supplier.category}</span>
              </td>
              <td data-label="Last Query">
                <span className="supplier-table__query" title={supplier.lastQuery}>
                  {supplier.lastQuery}
                </span>
              </td>
              <td data-label="Query Status">
                <StatusBadge status={supplier.status} />
              </td>
              <td data-label="Last Updated">{formatDate(supplier.lastUpdated)}</td>
              <td data-label="Action">
                <div className="supplier-table__actions">
                  {supplier.queryId ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onViewQuery(supplier.queryId)}
                    >
                      View Query
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onRaiseQuery(supplier.id)}
                    >
                      Raise Query
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
