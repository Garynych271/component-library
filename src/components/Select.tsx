import { useId, type SelectHTMLAttributes } from 'react'

export interface SelectOption<T extends string> {
  value: T
  label: string
  disabled?: boolean
}

export interface SelectProps<T extends string> extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value' | 'defaultValue'> {
  label: string
  options: readonly SelectOption<T>[]
  value: T | ''
  onValueChange: (value: T | '') => void
  placeholder?: string
  error?: string
  hint?: string
}

export function Select<T extends string>({
  label, options, value, onValueChange, placeholder, error, hint, id, className = '',
  'aria-describedby': describedBy, ...props
}: SelectProps<T>) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const messageId = `${selectId}-message`
  const description = [describedBy, (error || hint) ? messageId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={`ui-field ${className}`.trim()}>
      <label className="ui-field__label" htmlFor={selectId}>{label}</label>
      <div className="ui-select-wrap">
        <select
          {...props}
          id={selectId}
          className={`ui-field__control ui-select ${error ? 'ui-field__control--error' : ''}`.trim()}
          value={value}
          onChange={(event) => onValueChange(event.target.value as T | '')}
          aria-invalid={error ? true : undefined}
          aria-describedby={description}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((option) => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
        </select>
        <svg className="ui-select__chevron" aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      {(error || hint) && <p id={messageId} className={`ui-field__message ${error ? 'ui-field__message--error' : ''}`.trim()}>{error || hint}</p>}
    </div>
  )
}
