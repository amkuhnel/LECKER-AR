'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import Button from '@/components/common/Button'

/**
 * Settings page component
 * 
 * Allows users to reorder categories for the home page.
 * 
 * @returns {JSX.Element} Settings page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /configuracion route
 * ```
 */
export default function ConfiguracionPage(): JSX.Element {
  const router = useRouter()
  const { user } = useAuth()
  const [categories, setCategories] = useState<string[]>([
    'Pastas',
    'Hamburguesas',
    'Cafés',
    'Bodegón',
    'Empanadas',
    'Pizza',
    'Asado',
    'Sushi',
  ])

  /**
   * Move category up
   * 
   * @param {number} index - Category index to move up
   * @returns {void}
   */
  const moveUp = (index: number): void => {
    if (index === 0) return
    const newCategories = [...categories]
    ;[newCategories[index - 1], newCategories[index]] = [
      newCategories[index],
      newCategories[index - 1],
    ]
    setCategories(newCategories)
  }

  /**
   * Move category down
   * 
   * @param {number} index - Category index to move down
   * @returns {void}
   */
  const moveDown = (index: number): void => {
    if (index === categories.length - 1) return
    const newCategories = [...categories]
    ;[newCategories[index], newCategories[index + 1]] = [
      newCategories[index + 1],
      newCategories[index],
    ]
    setCategories(newCategories)
  }

  /**
   * Save category order
   * 
   * @returns {void}
   */
  const handleSave = (): void => {
    // TODO: Save to API
    localStorage.setItem('lecker_category_order', JSON.stringify(categories))
    router.back()
  }

  if (!user) {
    return <></>
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Configuración" />
      
      <div className="px-4 py-6">
        <h2 className="text-lg font-bold text-text mb-4">
          Reordenar categorías
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Arrastra o usa los botones para reordenar las categorías en la página principal
        </p>

        <div className="space-y-2 mb-6">
          {categories.map((category, index) => (
            <div
              key={category}
              className="flex items-center justify-between p-4 bg-background-light rounded-lg"
            >
              <span className="text-text font-medium">{category}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  className="px-3 py-1 bg-background-lighter text-text rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ↑
                </button>
                <button
                  onClick={() => moveDown(index)}
                  disabled={index === categories.length - 1}
                  className="px-3 py-1 bg-background-lighter text-text rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="primary" onClick={handleSave} className="w-full">
          Guardar cambios
        </Button>
      </div>

      <NavigationBar />
    </div>
  )
}

