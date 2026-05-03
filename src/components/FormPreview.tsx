import { useState } from 'react'
import type { FormField } from '../types/form'
import './FormPreview.css'

interface Props {
  fields: FormField[]
  topic: string
}

function FormPreview({ fields, topic }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const formTitle = topic.charAt(0).toUpperCase() + topic.slice(1) + ' Form'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  function handleDownload() {
    const fieldRows = fields.map((field) => {
      const label = `<label style="display:block;font-size:14px;font-weight:600;color:#374151;margin-bottom:6px;">${field.label}${field.required ? ' <span style="color:#ef4444">*</span>' : ''}</label>`
      const input = field.type === 'textarea'
        ? `<textarea placeholder="${field.placeholder}" rows="3" style="width:100%;padding:10px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;font-family:inherit;resize:vertical;box-sizing:border-box;"></textarea>`
        : `<input type="${field.type}" placeholder="${field.placeholder}" style="width:100%;padding:10px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;font-family:inherit;box-sizing:border-box;" />`
      return `<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:20px;">${label}${input}</div>`
    }).join('\n')

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${formTitle}</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f8f9fa; margin: 0; padding: 40px 20px; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 32px; max-width: 560px; margin: 0 auto; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    h1 { font-size: 22px; font-weight: 700; color: #1a1a2e; margin: 0 0 6px; }
    p { font-size: 13px; color: #9ca3af; margin: 0 0 28px; }
    button { width: 100%; padding: 12px; background: #6366f1; color: #fff; border: none; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; }
    button:hover { background: #4f46e5; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${formTitle}</h1>
    <p>Please fill out the form below.</p>
    <form onsubmit="alert('Form submitted!'); return false;">
      ${fieldRows}
      <button type="submit">Submit Form</button>
    </form>
  </div>
</body>
</html>`

    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${topic.replace(/\s+/g, '-').toLowerCase()}-form.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="preview-card">
      <div className="preview-header">
        <span className="preview-badge">Live Preview</span>
        <h2 className="preview-title">{formTitle}</h2>
        <p className="preview-subtitle">
          This is exactly what your form will look like.
        </p>
      </div>

      <button className="download-btn" onClick={handleDownload}>
        Download as HTML
      </button>

      {submitted ? (
        <div className="preview-success">
          <div className="preview-success-icon">✓</div>
          <h3 className="preview-success-title">Form Submitted!</h3>
          <p className="preview-success-text">Your response was received successfully.</p>
          <button className="preview-success-btn" onClick={() => setSubmitted(false)}>
            Fill out again
          </button>
        </div>
      ) : (
      <form className="preview-form" onSubmit={handleSubmit}>
        {fields.map((field) => (
          <div key={field.id} className="preview-field">
            <label className="preview-label">
              {field.label}
              {field.required && <span className="preview-required">*</span>}
            </label>

            {field.type === 'textarea' ? (
              <textarea
                className="preview-input"
                placeholder={field.placeholder}
                rows={3}
              />
            ) : field.type === 'checkbox' ? (
              <div className="preview-checkbox-row">
                <input type="checkbox" className="preview-checkbox" id={field.id} />
                <label htmlFor={field.id} className="preview-checkbox-label">
                  {field.placeholder || 'Yes'}
                </label>
              </div>
            ) : (
              <input
                type={field.type}
                className="preview-input"
                placeholder={field.placeholder}
              />
            )}
          </div>
        ))}

        <button type="submit" className="preview-submit">
          Submit Form
        </button>
      </form>
      )}
    </div>
  )
}

export default FormPreview
