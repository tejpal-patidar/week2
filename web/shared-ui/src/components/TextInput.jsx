import { useId } from 'react'

export function TextInput({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  helperText = '',
  disabled = false,
  className = '',
  inputClassName = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const hasError = Boolean(error)
  const errorId = `${inputId}-error`
  const helperId = `${inputId}-helper`
  const describedBy = hasError ? errorId : helperText ? helperId : undefined

  return (
    <div className={`w-full space-y-1.5 ${className}`.trim()}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-secondary-800"
        >
          {label}
          {required && (
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-required={required || undefined}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={`block w-full rounded-lg border px-3 py-2 text-sm text-secondary-900 shadow-sm placeholder:text-secondary-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-secondary-100 disabled:text-secondary-500 ${
          hasError
            ? 'border-danger focus:border-danger focus:ring-danger/40'
            : 'border-secondary-300 focus:border-primary-500 focus:ring-primary-500/40'
        } ${inputClassName}`.trim()}
        {...props}
      />
      {hasError ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="text-xs text-secondary-500">
            {helperText}
          </p>
        )
      )}
    </div>
  )
}
