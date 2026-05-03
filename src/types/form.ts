export type FieldType = 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'checkbox' | 'date'

export interface FormField {
  id: string
  label: string
  type: FieldType
  placeholder: string
  required: boolean
}
