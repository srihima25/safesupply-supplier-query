import { useState, useEffect } from 'react'
import Header from '../components/Header'
import PageNav from '../components/PageNav'
import Button from '../components/Button'
import { QUERY_CATEGORIES, PRIORITIES } from '../data/mockData'

const emptyForm = {
  supplierId: '',
  category: QUERY_CATEGORIES[0],
  subject: '',
  description: '',
  priority: 'Medium',
  attachment: null,
}

export default function RaiseQuery({
  suppliers,
  preselectedSupplierId,
  onCancel,
  onSubmit,
  showSuccess,
  onHomeClick,
}) {
  const [form, setForm] = useState({
    ...emptyForm,
    supplierId: preselectedSupplierId || '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (preselectedSupplierId) {
      setForm((prev) => ({ ...prev, supplierId: preselectedSupplierId }))
    }
  }, [preselectedSupplierId])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  function validate() {
    const next = {}
    if (!form.supplierId) next.supplierId = 'Please select a supplier'
    if (!form.subject.trim()) next.subject = 'Subject is required'
    if (!form.description.trim()) next.description = 'Please describe your question'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (showSuccess || !validate()) return
    onSubmit(form)
  }

  return (
    <div className="screen">
      <Header subtitle="Raise New Query" onHomeClick={onHomeClick} />

      <main className="main-content main-content--narrow">
        <PageNav label="Back to Suppliers" onBack={onCancel} />

        {showSuccess && (
          <div className="alert alert--success" role="alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20 6L9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Query submitted successfully. Redirecting to query details…</span>
          </div>
        )}

        <section className="panel">
          <div className="panel__header panel__header--stacked">
            <h2 className="panel__title">New Supplier Query</h2>
            <p className="panel__description">
              Submit a food safety or compliance question to your supplier. Required fields are marked.
            </p>
          </div>

          <form className="query-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="form-section" disabled={showSuccess}>
              <legend className="form-section__legend">Supplier &amp; Classification</legend>

              <div className="form-group">
                <label htmlFor="supplier">
                  Supplier <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <select
                  id="supplier"
                  className={`form-select ${errors.supplierId ? 'input--error' : ''}`}
                  value={form.supplierId}
                  onChange={(e) => handleChange('supplierId', e.target.value)}
                >
                  <option value="">Select a supplier…</option>
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.category}
                    </option>
                  ))}
                </select>
                {errors.supplierId && (
                  <span className="form-error" role="alert">
                    {errors.supplierId}
                  </span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category">Query Category</label>
                  <select
                    id="category"
                    className="form-select"
                    value={form.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                  >
                    {QUERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    className="form-select"
                    value={form.priority}
                    onChange={(e) => handleChange('priority', e.target.value)}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            <fieldset className="form-section" disabled={showSuccess}>
              <legend className="form-section__legend">Query Details</legend>

              <div className="form-group">
                <label htmlFor="subject">
                  Subject <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  className={errors.subject ? 'input--error' : ''}
                  placeholder="Brief summary of your query"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                />
                {errors.subject && (
                  <span className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="description">
                  Question / Description <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="description"
                  rows={5}
                  className={errors.description ? 'input--error' : ''}
                  placeholder="Describe your question in detail, including relevant batch numbers, SKUs, or compliance requirements…"
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
                {errors.description && (
                  <span className="form-error" role="alert">
                    {errors.description}
                  </span>
                )}
              </div>
            </fieldset>

            <fieldset className="form-section" disabled={showSuccess}>
              <legend className="form-section__legend">Supporting Documents</legend>

              <div className="form-group">
                <label htmlFor="attachment">Attachment (optional)</label>
                <div className="file-upload">
                  <input
                    id="attachment"
                    type="file"
                    onChange={(e) => handleChange('attachment', e.target.files?.[0] || null)}
                  />
                  <div className="file-upload__area">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="file-upload__text">
                      {form.attachment
                        ? form.attachment.name
                        : 'Click to upload supporting documents (PDF, images)'}
                    </span>
                  </div>
                </div>
              </div>
            </fieldset>

            <div className="form-actions">
              <Button variant="secondary" type="button" onClick={onCancel} disabled={showSuccess}>
                Cancel
              </Button>
              <Button type="submit" disabled={showSuccess}>
                Submit Query
              </Button>
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}
