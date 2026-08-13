export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateTime(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function computeSummary(suppliers) {
  const total = suppliers.length
  const pending = suppliers.filter((s) => s.status === 'Pending').length
  const resolved = suppliers.filter((s) => s.status === 'Resolved').length
  const urgent = suppliers.filter((s) => s.status === 'Urgent').length
  return { total, pending, resolved, urgent }
}

export function filterSuppliers(suppliers, searchTerm, statusFilter) {
  const term = searchTerm.trim().toLowerCase()
  return suppliers.filter((supplier) => {
    const matchesSearch =
      !term ||
      supplier.name.toLowerCase().includes(term) ||
      supplier.category.toLowerCase().includes(term) ||
      supplier.lastQuery.toLowerCase().includes(term)

    const matchesStatus =
      statusFilter === 'All' || supplier.status === statusFilter

    return matchesSearch && matchesStatus
  })
}
