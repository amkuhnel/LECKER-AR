import React from 'react'
import { FaSearch } from 'react-icons/fa'
import Input from '@/components/common/Input'

/**
 * SearchBar component props
 * 
 * @interface SearchBarProps
 * @property {string} [value] - Current search value
 * @property {Function} [onChange] - Change handler function
 * @property {Function} [onFocus] - Focus handler function
 */
interface SearchBarProps {
  value?: string
  onChange?: (value: string) => void
  onFocus?: () => void
}

/**
 * Search bar component for home page
 * 
 * Provides a prominent search input with icon for finding businesses.
 * 
 * @param {SearchBarProps} props - Component props
 * @returns {JSX.Element} Search bar element
 * 
 * @example
 * ```tsx
 * <SearchBar
 *   value={searchQuery}
 *   onChange={(value) => setSearchQuery(value)}
 *   onFocus={() => setShowFilters(true)}
 * />
 * ```
 */
export default function SearchBar({
  value = '',
  onChange,
  onFocus,
}: SearchBarProps): JSX.Element {
  return (
    <div className="relative w-full mb-4">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
        <FaSearch />
      </div>
      <input
        type="text"
        placeholder="Buscar"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
        className="w-full pl-12 pr-4 py-3 rounded-lg bg-white text-background placeholder-text-muted border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  )
}



