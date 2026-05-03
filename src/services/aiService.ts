import Groq from 'groq-sdk'
import type { FormField } from '../types/form'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
})

export async function generateFormFields(topic: string): Promise<FormField[]> {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    temperature: 0.7,
    messages: [
      {
        role: 'user',
        content: `You are a form builder AI. Generate 5 to 7 form fields for a "${topic}" form.

Return ONLY a valid JSON array with no markdown, no code blocks, no explanation.

Each item must have exactly these fields:
- id: unique lowercase string with underscores (e.g. "full_name")
- label: human-readable label (e.g. "Full Name")
- type: one of "text", "email", "tel", "number", "textarea", "checkbox", "date"
- placeholder: short example value (e.g. "e.g. John Smith")
- required: true or false`,
      },
    ],
  })

  const rawText = completion.choices[0].message.content ?? '[]'

  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim()

  return JSON.parse(cleaned) as FormField[]
}
