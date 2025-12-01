import React from 'react'

/**
 * Input component props
 * 
 * @interface InputProps
 * @property {string} [type='text'] - Input type
 * @property {string} [placeholder] - Placeholder text
 * @property {string} [value] - Input value
 * @property {string} [name] - Input name attribute
 * @property {string} [id] - Input id attribute
 * @property {boolean} [required=false] - Whether input is required
 * @property {boolean} [disabled=false] - Whether input is disabled
 * @property {Function} [onChange] - Change handler function
 * @property {Function} [onKeyPress] - Key press handler function
 * @property {string} [className] - Additional CSS classes
 * @property {string} [label] - Label text for input
 */
interface InputProps {
  type?: string
  placeholder?: string
  value?: string
  name?: string
  id?: string
  required?: boolean
  disabled?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void
  className?: string
  label?: string
}

/**
 * Reusable input component
 * 
 * Provides consistent input styling and behavior across the application.
 * 
 * @param {InputProps} props - Component props
 * @returns {JSX.Element} Input element with optional label
 * 
 * @example
 * ```tsx
 * <Input
 *   label="Usuario"
 *   type="text"
 *   placeholder="Ingresa tu usuario"
 *   value={username}
 *   onChange={(e) => setUsername(e.target.value)}
 * />
 * 
 * <Input
 *   label="Contraseña"
 *   type="password"
 *   placeholder="Ingresa tu contraseña"
 *   value={password}
 *   onChange={(e) => setPassword(e.target.value)}
 * />
 * ```
 */
export default function Input({
  type = 'text',
  placeholder,
  value,
  name,
  id,
  required = false,
  disabled = false,
  onChange,
  onKeyPress,
  className = '',
  label,
}: InputProps): JSX.Element {
  const inputClasses = `w-full px-4 py-3 rounded-lg bg-white text-background placeholder-text-muted border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed ${className}`

  const inputElement = (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      name={name}
      id={id || name}
      required={required}
      disabled={disabled}
      onChange={onChange}
      onKeyPress={onKeyPress}
      className={inputClasses}
    />
  )

  if (label) {
    return (
      <div className="w-full">
        <label htmlFor={id || name} className="block text-text-secondary mb-2 text-sm">
          {label}
          {required && <span className="text-primary ml-1">*</span>}
        </label>
        {inputElement}
      </div>
    )
  }

  return inputElement
}

