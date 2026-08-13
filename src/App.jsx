import { useState, useCallback, useRef, useEffect } from 'react'
import Dashboard from './screens/Dashboard'
import RaiseQuery from './screens/RaiseQuery'
import QueryDetails from './screens/QueryDetails'
import {
  initialSuppliers,
  initialQueries,
  generateQueryId,
} from './data/mockData'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState('dashboard')
  const [suppliers, setSuppliers] = useState(initialSuppliers)
  const [queries, setQueries] = useState(initialQueries)
  const [selectedQueryId, setSelectedQueryId] = useState(null)
  const [preselectedSupplierId, setPreselectedSupplierId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showSuccess, setShowSuccess] = useState(false)
  const redirectTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current)
      }
    }
  }, [])

  const navigateToDashboard = useCallback(() => {
    setScreen('dashboard')
    setPreselectedSupplierId(null)
    setShowSuccess(false)
  }, [])

  function handleRaiseQuery(supplierId) {
    setPreselectedSupplierId(supplierId)
    setShowSuccess(false)
    setScreen('raiseQuery')
  }

  function handleViewQuery(queryId) {
    setSelectedQueryId(queryId)
    setScreen('queryDetails')
  }

  function handleSubmitQuery(form) {
    const supplier = suppliers.find((s) => s.id === form.supplierId)
    if (!supplier) return

    const now = new Date().toISOString()
    const queryId = generateQueryId(queries)
    const status = form.priority === 'High' ? 'Urgent' : 'Pending'

    const newQuery = {
      id: queryId,
      supplierId: supplier.id,
      supplierName: supplier.name,
      subject: form.subject.trim(),
      category: form.category,
      priority: form.priority,
      status,
      description: form.description.trim(),
      createdAt: now,
      lastUpdated: now,
      timeline: [
        { step: 'Query Submitted', date: now, completed: true },
        { step: 'Supplier Reviewing', date: null, completed: false },
        { step: 'Response Received', date: null, completed: false },
        { step: 'Resolved', date: null, completed: false },
      ],
      supplierResponse: null,
    }

    setQueries((prev) => ({ ...prev, [queryId]: newQuery }))
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplier.id
          ? {
              ...s,
              lastQuery: form.subject.trim(),
              status,
              lastUpdated: now,
              queryId,
            }
          : s,
      ),
    )

    setSelectedQueryId(queryId)
    setShowSuccess(true)

    redirectTimerRef.current = setTimeout(() => {
      setShowSuccess(false)
      setScreen('queryDetails')
    }, 1800)
  }

  return (
    <div className="app">
      {screen === 'dashboard' && (
        <Dashboard
          suppliers={suppliers}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onRaiseQuery={handleRaiseQuery}
          onViewQuery={handleViewQuery}
          onHomeClick={navigateToDashboard}
        />
      )}

      {screen === 'raiseQuery' && (
        <RaiseQuery
          suppliers={suppliers}
          preselectedSupplierId={preselectedSupplierId}
          onCancel={navigateToDashboard}
          onSubmit={handleSubmitQuery}
          showSuccess={showSuccess}
          onHomeClick={navigateToDashboard}
        />
      )}

      {screen === 'queryDetails' && (
        <QueryDetails
          query={queries[selectedQueryId]}
          onBack={navigateToDashboard}
          onHomeClick={navigateToDashboard}
        />
      )}
    </div>
  )
}
