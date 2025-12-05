'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FaHome, FaUser, FaPlus, FaComments, FaBell } from 'react-icons/fa'

/**
 * Navigation bar item configuration
 * 
 * @interface NavItem
 * @property {string} href - Navigation path
 * @property {React.ComponentType} icon - Icon component
 * @property {string} label - Accessibility label
 * @property {number} [badge] - Optional badge count for notifications
 */
interface NavItem {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  badge?: number
}

/**
 * Bottom navigation bar component
 * 
 * Provides main navigation for the application with icons and badges.
 * Highlights the current active route.
 * 
 * @returns {JSX.Element} Navigation bar element
 * 
 * @example
 * ```tsx
 * // Used in layout or page components
 * <NavigationBar />
 * ```
 */
export default function NavigationBar(): JSX.Element {
  const pathname = usePathname()

  const navItems: NavItem[] = [
    { href: '/home', icon: FaHome, label: 'Inicio' },
    { href: '/perfil', icon: FaUser, label: 'Mi Perfil' },
    { href: '/nueva-resena', icon: FaPlus, label: 'Nueva Reseña' },
    { href: '/chats', icon: FaComments, label: 'Chats' },
    { href: '/notificaciones', icon: FaBell, label: 'Notificaciones', badge: 5 },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-light border-t border-background-lighter z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full relative transition-colors ${
                isActive ? 'text-primary' : 'text-text-secondary'
              }`}
              aria-label={item.label}
            >
              <div className="relative">
                <Icon className="text-xl" />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}



