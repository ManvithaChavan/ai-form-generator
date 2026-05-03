import { useState } from 'react'
import { generateFormFields } from '../services/aiService'
import type { FormField } from '../types/form'
import FieldsList from '../components/FieldsList'
import FormPreview from '../components/FormPreview'
import './HomePage.css'

function HomePage() {
  const [topic, setTopic] = useState('')
  const [fields, setFields] = useState<FormField[]>([])
  const [originalFields, setOriginalFields] = useState<FormField[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleGenerate() {
    if (!topic.trim()) return
    setLoading(true)
    setError('')
    setFields([])
    setOriginalFields([])
    try {
      const generatedFields = await generateFormFields(topic)
      setFields(generatedFields)
      setOriginalFields(generatedFields)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`home-page ${fields.length > 0 ? 'has-fields' : ''}`}>
      <div className="hero-section">
        <h1 className="title">AI Form Generator</h1>
        <p className="subtitle">
          Describe what your form is for, and AI will build it for you.
        </p>
      </div>

      <div className="input-card">
        <label htmlFor="topic-input" className="input-label">
          What is your form about?
        </label>
        <input
          id="topic-input"
          type="text"
          className="topic-input"
          placeholder="e.g. job application, customer feedback, event registration"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
        />
        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={!topic.trim() || loading}
        >
          {loading ? 'Generating...' : 'Generate Form'}
        </button>
        {error && <p className="error-text">{error}</p>}
      </div>

      {fields.length > 0 && (
        <div className="editor-layout">
          <FieldsList fields={fields} onChange={setFields} onReset={() => setFields(originalFields)} />
          <FormPreview fields={fields} topic={topic} />
        </div>
      )}
    </main>
  )
}

export default HomePage
