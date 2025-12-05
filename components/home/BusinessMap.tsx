'use client'

import React from 'react'
import type { Business } from '@/types'

/**
 * BusinessMap component props
 * 
 * @interface BusinessMapProps
 * @property {Business[]} businesses - List of businesses to display
 * @property {number} userLatitude - User's latitude
 * @property {number} userLongitude - User's longitude
 */
interface BusinessMapProps {
  businesses: Business[]
  userLatitude: number
  userLongitude: number
}

/**
 * Business map component
 * 
 * Displays a map with businesses within 5km range.
 * For MVP, shows a placeholder map visualization.
 * 
 * @param {BusinessMapProps} props - Component props
 * @returns {JSX.Element} Map element
 * 
 * @example
 * ```tsx
 * <BusinessMap
 *   businesses={nearbyBusinesses}
 *   userLatitude={-34.5074}
 *   userLongitude={-58.4873}
 * />
 * ```
 */
export default function BusinessMap({
  businesses,
  userLatitude,
  userLongitude,
}: BusinessMapProps): JSX.Element {
  // TODO: Integrate with actual map library (Google Maps, Mapbox, etc.)
  // For MVP, showing a placeholder

  return (
    <div className="w-full h-64 bg-background-light rounded-lg mb-6 relative overflow-hidden">
      {/* Placeholder map */}
      <div className="absolute inset-0 flex items-center justify-center text-text-secondary">
        <div className="text-center">
          <p className="text-lg mb-2">🗺️</p>
          <p className="text-sm">Mapa de locales</p>
          <p className="text-xs mt-1">{businesses.length} locales encontrados</p>
        </div>
      </div>

      {/* Mock business markers */}
      {businesses.slice(0, 5).map((business, index) => (
        <div
          key={business.id}
          className="absolute"
          style={{
            left: `${20 + index * 15}%`,
            top: `${30 + (index % 2) * 20}%`,
          }}
        >
          <div className="w-3 h-3 bg-primary rounded-full border-2 border-white shadow-lg"></div>
        </div>
      ))}
    </div>
  )
}



