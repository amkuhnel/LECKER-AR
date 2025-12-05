import React from 'react'
import Link from 'next/link'
import StarRating from '@/components/common/StarRating'
import type { Business } from '@/types'
import { formatRating } from '@/utils/format'

/**
 * BusinessCard component props
 * 
 * @interface BusinessCardProps
 * @property {Business} business - Business data to display
 */
interface BusinessCardProps {
  business: Business
}

/**
 * Business card component for carousel
 * 
 * Displays business information with image, name, category, rating, and review count.
 * 
 * @param {BusinessCardProps} props - Component props
 * @returns {JSX.Element} Business card element
 * 
 * @example
 * ```tsx
 * <BusinessCard business={businessData} />
 * ```
 */
export default function BusinessCard({ business }: BusinessCardProps): JSX.Element {
  return (
    <Link
      href={`/negocio/${business.id}`}
      className="flex-shrink-0 w-48 bg-background-light rounded-lg overflow-hidden"
    >
      <div className="w-48 h-32 bg-background-lighter flex items-center justify-center">
        {business.imageUrl ? (
          <img
            src={business.imageUrl}
            alt={business.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-4xl">🍽️</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-bold text-text mb-1 truncate">{business.name}</h3>
        <p className="text-sm text-text-secondary mb-2">{business.category}</p>
        <div className="flex items-center gap-2">
          <StarRating rating={business.averageRating} size="sm" />
          <span className="text-xs text-text-secondary">
            {formatRating(business.averageRating)} ({business.reviewCount} reseñas)
          </span>
        </div>
      </div>
    </Link>
  )
}



