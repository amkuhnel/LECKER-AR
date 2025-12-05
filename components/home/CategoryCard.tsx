import React from 'react'
import Image from 'next/image'

/**
 * CategoryCard component props
 * 
 * @interface CategoryCardProps
 * @property {string} name - Category name
 * @property {string} [imageUrl] - Category image URL
 * @property {number} [reviewCount] - Number of reviews in this category
 * @property {Function} [onClick] - Click handler
 */
interface CategoryCardProps {
  name: string
  imageUrl?: string
  reviewCount?: number
  onClick?: () => void
}

/**
 * Category card component for carousel
 * 
 * Displays a category with image and optional review count.
 * 
 * @param {CategoryCardProps} props - Component props
 * @returns {JSX.Element} Category card element
 * 
 * @example
 * ```tsx
 * <CategoryCard
 *   name="Pastas"
 *   imageUrl="/images/pasta.jpg"
 *   reviewCount={25}
 *   onClick={() => filterByCategory('Pastas')}
 * />
 * ```
 */
export default function CategoryCard({
  name,
  imageUrl,
  reviewCount,
  onClick,
}: CategoryCardProps): JSX.Element {
  return (
    <div
      onClick={onClick}
      className={`flex-shrink-0 w-24 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="w-24 h-24 rounded-full bg-background-light mb-2 overflow-hidden flex items-center justify-center">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-3xl">🍝</span>
        )}
      </div>
      <p className="text-sm text-text text-center truncate">{name}</p>
      {reviewCount !== undefined && (
        <p className="text-xs text-text-secondary text-center">{reviewCount} reseñas</p>
      )}
    </div>
  )
}



