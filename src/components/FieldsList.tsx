import { useState, useRef, useEffect } from 'react'
import type { FormField, FieldType } from '../types/form'
import './FieldsList.css'

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: 'text',     label: 'Text' },
  { value: 'email',    label: 'Email' },
  { value: 'tel',      label: 'Phone' },
  { value: 'number',   label: 'Number' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date',     label: 'Date' },
]

interface Props {
  fields: FormField[]
  onChange: (fields: FormField[]) => void
  onReset: () => void
}

function FieldsList({ fields, onChange, onReset }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editingId])

  function handleLabelChange(id: string, newLabel: string) {
    onChange(
      fields.map((field) =>
        field.id === id ? { ...field, label: newLabel } : field
      )
    )
  }

  function handleDelete(id: string) {
    onChange(fields.filter((field) => field.id !== id))
  }

  function handleTypeChange(id: string, newType: FieldType) {
    onChange(fields.map((field) => field.id === id ? { ...field, type: newType } : field))
  }

  function handleRequiredToggle(id: string) {
    onChange(fields.map((field) => field.id === id ? { ...field, required: !field.required } : field))
  }

  function handleMoveUp(index: number) {
    if (index === 0) return
    const newFields = [...fields]
    ;[newFields[index - 1], newFields[index]] = [newFields[index], newFields[index - 1]]
    onChange(newFields)
  }

  function handleMoveDown(index: number) {
    if (index === fields.length - 1) return
    const newFields = [...fields]
    ;[newFields[index], newFields[index + 1]] = [newFields[index + 1], newFields[index]]
    onChange(newFields)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') setEditingId(null)
    if (e.key === 'Escape') setEditingId(null)
  }

  function handleAddField() {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      label: 'New Field',
      type: 'text',
      placeholder: 'Enter value',
      required: false,
    }
    const updated = [...fields, newField]
    onChange(updated)
    setEditingId(newField.id)
  }

  return (
    <div className="fields-card">
      <div className="fields-header">
        <div className="fields-header-top">
          <h2 className="fields-title">Generated Fields</h2>
          <button className="reset-btn" onClick={onReset} title="Restore original fields">
            Reset
          </button>
        </div>
        <p className="fields-hint">Click a label to rename · Use arrows to reorder</p>
      </div>

      <ul className="fields-list">
        {fields.map((field, index) => (
          <li key={field.id} className="field-item">

            <div className="field-order">
              <button
                className="order-btn"
                onClick={() => handleMoveUp(index)}
                disabled={index === 0}
                title="Move up"
              >↑</button>
              <button
                className="order-btn"
                onClick={() => handleMoveDown(index)}
                disabled={index === fields.length - 1}
                title="Move down"
              >↓</button>
            </div>

            <div className="field-info">
              {editingId === field.id ? (
                <input
                  ref={inputRef}
                  className="field-label-input"
                  value={field.label}
                  onChange={(e) => handleLabelChange(field.id, e.target.value)}
                  onBlur={() => setEditingId(null)}
                  onKeyDown={handleKeyDown}
                />
              ) : (
                <span
                  className="field-label"
                  onClick={() => setEditingId(field.id)}
                  title="Click to rename"
                >
                  {field.label}
                </span>
              )}
              <span className="field-placeholder">{field.placeholder}</span>
            </div>

            <div className="field-meta">
              <select
                className="field-type-select"
                value={field.type}
                onChange={(e) => handleTypeChange(field.id, e.target.value as FieldType)}
              >
                {FIELD_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              <button
                className={`field-required-toggle ${field.required ? 'is-required' : 'is-optional'}`}
                onClick={() => handleRequiredToggle(field.id)}
                title="Click to toggle required"
              >
                {field.required ? 'Required' : 'Optional'}
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(field.id)}
                title="Delete field"
              >✕</button>
            </div>

          </li>
        ))}
      </ul>

      <button className="add-field-btn" onClick={handleAddField}>
        + Add Field
      </button>
    </div>
  )
}

export default FieldsList
