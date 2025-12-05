import React from 'react'

/**
 * Button component props
 * 
 * @interface ButtonProps
 * @property {React.ReactNode} children - Button content
 * @property {'primary' | 'secondary' | 'outline'} [variant='primary'] - Button style variant
 * @property {'button' | 'submit' | 'reset'} [type='button'] - Button type
 * @property {boolean} [disabled=false] - Whether button is disabled
 * @property {Function} [onClick] - Click handler function
 * @property {string} [className] - Additional CSS classes
 */
interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
  className?: string
}

/**
 * Reusable button component
 * 
 * Provides consistent button styling across the application with
 * multiple variants and states.
 * 
 * @param {ButtonProps} props - Component props
 * @returns {JSX.Element} Button element
 * 
 * @example
 * ```tsx
 * <Button variant="primary" onClick={handleClick}>
 *   Continuar
 * </Button>
 * 
 * <Button variant="outline" disabled>
 *   Cancelar
 * </Button>
 * ```
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  onClick,
  className = '',
}: ButtonProps): JSX.Element {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-dark active:bg-primary-dark',
    secondary: 'bg-background-light text-text hover:bg-background-lighter active:bg-background-lighter',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white active:bg-primary-dark',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  )
}



