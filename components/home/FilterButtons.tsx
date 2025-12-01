'use client'

import React, { useState } from 'react'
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

  const categories = ['Pastas', 'Hamburguesas', 'Cafés', 'Bodegón', 'Empanadas', 'Pizza', 'Asado']
  const ratings = [4.5, 4.0, 3.5, 3.0]
  const distances = [1, 3, 5, 10]

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
      {/* Category filter */}
      <div className="relative flex-shrink-0">
        <button
          onClick={() => setShowCategoryMenu(!showCategoryMenu)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Categoría</span>
          <FaChevronDown className="text-xs" />
        </button>
        {showCategoryMenu && (
          <div className="absolute top-full left-0 mt-2 bg-background-light border border-background-lighter rounded-lg shadow-lg z-10 min-w-[200px]">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onFiltersChange({ ...filters, category })
                  setShowCategoryMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-background-lighter text-text"
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Rating filter */}
      <div className="relative flex-shrink-0">
        <button
          onClick={() => setShowRatingMenu(!showRatingMenu)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Puntaje</span>
          <FaChevronDown className="text-xs" />
        </button>
        {showRatingMenu && (
          <div className="absolute top-full left-0 mt-2 bg-background-light border border-background-lighter rounded-lg shadow-lg z-10 min-w-[150px]">
            {ratings.map((rating) => (
              <button
                key={rating}
                onClick={() => {
                  onFiltersChange({ ...filters, minRating: rating })
                  setShowRatingMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-background-lighter text-text"
              >
                {rating}+ ⭐
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Distance filter */}
      <div className="relative flex-shrink-0">
        <button
          onClick={() => setShowDistanceMenu(!showDistanceMenu)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Distancia</span>
          <FaChevronDown className="text-xs" />
        </button>
        {showDistanceMenu && (
          <div className="absolute top-full left-0 mt-2 bg-background-light border border-background-lighter rounded-lg shadow-lg z-10 min-w-[150px]">
            {distances.map((distance) => (
              <button
                key={distance}
                onClick={() => {
                  onFiltersChange({ ...filters, maxDistance: distance })
                  setShowDistanceMenu(false)
                }}
                className="w-full text-left px-4 py-2 hover:bg-background-lighter text-text"
              >
                {distance} km
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Extras filter */}
      <div className="relative flex-shrink-0">
        <button
          onClick={() => setShowExtrasMenu(!showExtrasMenu)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-background rounded-lg border border-background-lighter whitespace-nowrap"
        >
          <span>Extras</span>
          <FaChevronDown className="text-xs" />
        </button>
        {showExtrasMenu && (
          <div className="absolute top-full left-0 mt-2 bg-background-light border border-background-lighter rounded-lg shadow-lg z-10 min-w-[200px]">
            {Object.entries(filters.extras).map(([key, value]) => (
              <label
                key={key}
                className="flex items-center gap-2 px-4 py-2 hover:bg-background-lighter cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => {
                    onFiltersChange({
                      ...filters,
                      extras: { ...filters.extras, [key]: e.target.checked },
                    })
                  }}
                  className="rounded"
                />
                <span className="text-text text-sm capitalize">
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

