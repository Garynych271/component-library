import { useId, type InputHTMLAttributes } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
}

export function Input({ label, error, hint, id, className = '', 'aria-describedby': describedBy, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const description = [describedBy, (error || hint) ? messageId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={`ui-field ${className}`.trim()}>
      <label className="ui-field__label" htmlFor={inputId}>{label}</label>
      <input
        {...props}
        id={inputId}
        className={`ui-field__control ${error ? 'ui-field__control--error' : ''}`.trim()}
        aria-invalid={error ? true : undefined}
        aria-describedby={description}
      />
      {(error || hint) && <p id={messageId} className={`ui-field__message ${error ? 'ui-field__message--error' : ''}`.trim()}>{error || hint}</p>}
    </div>
  )
}
