'use client'

import React, { useState, useEffect, useRef } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import type { SearchFilters } from '@/types'

/**
 * FilterButtons component props
 * 
 * @interface FilterButtonsProps
 * @property {SearchFilters} filters - Current filter values
 * @property {Function} onFiltersChange - Callback when filters change
 */
interface FilterButtonsProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
}

/**
 * Filter buttons component
 * 
 * Displays filter options for category, rating, distance, and extras.
 * 
 * @param {FilterButtonsProps} props - Component props
 * @returns {JSX.Element} Filter buttons element
 * 
 * @example
 * ```tsx
 * <FilterButtons
 *   filters={currentFilters}
 *   onFiltersChange={(newFilters) => setFilters(newFilters)}
 * />
 * ```
 */
export default function FilterButtons({
  filters,
  onFiltersChange,
}: FilterButtonsProps): JSX.Element {
  const [showCategoryMenu, setShowCategoryMenu] = useState(false)
  const [showRatingMenu, setShowRatingMenu] = useState(false)
  const [showDistanceMenu, setShowDistanceMenu] = useState(false)
  const [showExtrasMenu, setShowExtrasMenu] = useState(false)

  const categoryRef = useRef<HTMLDivElement>(null)
  const ratingRef = useRef<HTMLDivElement>(null)
  const distanceRef = useRef<HTMLDivElement>(null)
  const extrasRef = useRef<HTMLDivElement>(null)

  const categories = ['Pastas', 'Hamburguesas', 'Cafés', 'Bodegón', 'Empanadas', 'Pizza', 'Asado']
  const ratings = [4.5, 4.0, 3.5, 3.0]
  const distances = [1, 3, 5, 10]

  // Cerrar menús al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setShowCategoryMenu(false)
      }
      if (ratingRef.current && !ratingRef.current.contains(event.target as Node)) {
        setShowRatingMenu(false)
      }
      if (distanceRef.current && !distanceRef.current.contains(event.target as Node)) {
        setShowDistanceMenu(false)
      }
      if (extrasRef.current && !extrasRef.current.contains(event.target as Node)) {
        setShowExtrasMenu(false)
      }
    }

    if (showCategoryMenu || showRatingMenu || showDistanceMenu || showExtrasMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showCategoryMenu, showRatingMenu, showDistanceMenu, showExtrasMenu])

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide" style={{ overflowY: 'visible' }}>
      {/* Category filter */}
      <div ref={categoryRef} className="relative flex-shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowCategoryMenu(!showCategoryMenu)
            setShowRatingMenu(false)
            setShowDistanceMenu(false)
            setShowExtrasMenu(false)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>{filters.category || 'Categoría'}</span>
          <FaChevronDown className={`text-xs transition-transform ${showCategoryMenu ? 'rotate-180' : ''}`} />
        </button>
        {showCategoryMenu && (
          <div 
            className="absolute top-full left-0 mt-1 bg-background-light border-2 border-primary rounded-lg shadow-2xl min-w-[200px]"
            style={{ 
              zIndex: 99999,
              position: 'absolute'
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onFiltersChange({ ...filters, category: undefined })
                setShowCategoryMenu(false)
              }}
              className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm border-b border-background-lighter"
            >
              Todas las categorías
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onFiltersChange({ ...filters, category })
                  setShowCategoryMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm"
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Rating filter */}
      <div ref={ratingRef} className="relative flex-shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowRatingMenu(!showRatingMenu)
            setShowCategoryMenu(false)
            setShowDistanceMenu(false)
            setShowExtrasMenu(false)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Puntaje</span>
          <FaChevronDown className={`text-xs transition-transform ${showRatingMenu ? 'rotate-180' : ''}`} />
        </button>
        {showRatingMenu && (
          <div 
            className="absolute top-full left-0 mt-1 bg-background-light border-2 border-primary rounded-lg shadow-2xl min-w-[150px]"
            style={{ 
              zIndex: 99999,
              position: 'absolute'
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onFiltersChange({ ...filters, minRating: undefined })
                setShowRatingMenu(false)
              }}
              className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm border-b border-background-lighter"
            >
              Todos los puntajes
            </button>
            {ratings.map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onFiltersChange({ ...filters, minRating: rating })
                  setShowRatingMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm"
              >
                {rating}+ ⭐
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Distance filter */}
      <div ref={distanceRef} className="relative flex-shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowDistanceMenu(!showDistanceMenu)
            setShowCategoryMenu(false)
            setShowRatingMenu(false)
            setShowExtrasMenu(false)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Distancia</span>
          <FaChevronDown className={`text-xs transition-transform ${showDistanceMenu ? 'rotate-180' : ''}`} />
        </button>
        {showDistanceMenu && (
          <div 
            className="absolute top-full left-0 mt-1 bg-background-light border-2 border-primary rounded-lg shadow-2xl min-w-[150px]"
            style={{ 
              zIndex: 99999,
              position: 'absolute'
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onFiltersChange({ ...filters, maxDistance: undefined })
                setShowDistanceMenu(false)
              }}
              className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm border-b border-background-lighter"
            >
              Todas las distancias
            </button>
            {distances.map((distance) => (
              <button
                key={distance}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onFiltersChange({ ...filters, maxDistance: distance })
                  setShowDistanceMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-primary hover:bg-opacity-20 text-text text-sm"
              >
                {distance} km
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Extras filter */}
      <div ref={extrasRef} className="relative flex-shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowExtrasMenu(!showExtrasMenu)
            setShowCategoryMenu(false)
            setShowRatingMenu(false)
            setShowDistanceMenu(false)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Extras</span>
          <FaChevronDown className={`text-xs transition-transform ${showExtrasMenu ? 'rotate-180' : ''}`} />
        </button>
        {showExtrasMenu && (
          <div 
            className="absolute top-full left-0 mt-1 bg-background-light border-2 border-primary rounded-lg shadow-2xl min-w-[200px] max-h-[300px] overflow-y-auto"
            style={{ 
              zIndex: 99999,
              position: 'absolute'
            }}
          >
            {Object.entries(filters.extras).map(([key, value]) => (
              <label
                key={key}
                className="flex items-center gap-2 px-4 py-2 hover:bg-primary hover:bg-opacity-20 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                }}
              >
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => {
                    e.stopPropagation()
                    onFiltersChange({
                      ...filters,
                      extras: { ...filters.extras, [key]: e.target.checked },
                    })
                  }}
                  className="rounded"
                />
                <span className="text-text text-sm">
                  {key === 'petFriendly' && 'Pet Friendly'}
                  {key === 'celiacFriendly' && 'Celiaco'}
                  {key === 'veganFriendly' && 'Vegano'}
                  {key === 'idealForDates' && 'Ideal para citas'}
                  {key === 'idealForFriends' && 'Juntada con amigos'}
                  {key === 'idealForFamily' && 'En familia'}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
