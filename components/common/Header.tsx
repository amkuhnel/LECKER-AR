'use client'

import React from 'react'
import Link from 'next/link'
import { FaBars } from 'react-icons/fa'

/**
 * Header component props
 * 
 * @interface HeaderProps
 * @property {string} [title='Lecker'] - Header title
 * @property {boolean} [showMenu=true] - Whether to show menu icon
 * @property {Function} [onMenuClick] - Menu click handler
 */
interface HeaderProps {
  title?: string
  showMenu?: boolean
  onMenuClick?: () => void
}

/**
 * Application header component
 * 
 * Provides consistent header styling across pages with optional
 * menu button and title.
 * 
 * @param {HeaderProps} props - Component props
 * @returns {JSX.Element} Header element
 * 
 * @example
 * ```tsx
 * <Header title="Lecker" showMenu onMenuClick={handleMenuClick} />
 * ```
 */
export default function Header({
  title = 'Lecker',
  showMenu = true,
  onMenuClick,
}: HeaderProps): JSX.Element {
  return (
    <header className="bg-background-light border-b border-background-lighter px-4 py-3 flex items-center justify-between">
      {showMenu && (
        <button
          onClick={onMenuClick}
          className="text-text hover:text-primary transition-colors"
          aria-label="Menú"
        >
          <FaBars className="text-xl" />
        </button>
      )}
      <h1 className="text-xl font-bold text-text flex-1 text-center">{title}</h1>
      {showMenu && <div className="w-6" />} {/* Spacer for centering */}
    </header>
  )
}



