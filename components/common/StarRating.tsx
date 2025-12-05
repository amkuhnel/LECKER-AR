import React from 'react'
import { FaStar } from 'react-icons/fa'

/**
 * StarRating component props
 * 
 * @interface StarRatingProps
 * @property {number} rating - Current rating value (1-5)
 * @property {boolean} [interactive=false] - Whether stars are clickable
 * @property {Function} [onRatingChange] - Callback when rating changes (only if interactive)
 * @property {string} [className] - Additional CSS classes
 * @property {'sm' | 'md' | 'lg'} [size='md'] - Star size
 */
interface StarRatingProps {
  rating: number
  interactive?: boolean
  onRatingChange?: (rating: number) => void
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Star rating component
 * 
 * Displays a 5-star rating system. Can be used for display only
 * or as an interactive rating selector.
 * 
 * @param {StarRatingProps} props - Component props
 * @returns {JSX.Element} Star rating element
 * 
 * @example
 * ```tsx
 * // Display only
 * <StarRating rating={4.5} />
 * 
 * // Interactive
 * <StarRating
 *   rating={selectedRating}
 *   interactive
 *   onRatingChange={(newRating) => setSelectedRating(newRating)}
 * />
 * ```
 */
export default function StarRating({
  rating,
  interactive = false,
  onRatingChange,
  className = '',
  size = 'md',
}: StarRatingProps): JSX.Element {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  const handleStarClick = (starValue: number): void => {
    if (interactive && onRatingChange) {
      onRatingChange(starValue)
    }
  }

  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1
    const isFilled = starValue <= Math.round(rating)
    const isHalfFilled = starValue === Math.ceil(rating) && rating % 1 !== 0

    return (
      <button
        key={starValue}
        type="button"
        onClick={() => handleStarClick(starValue)}
        disabled={!interactive}
        className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'} ${sizeClasses[size]}`}
        aria-label={`${starValue} estrella${starValue > 1 ? 's' : ''}`}
      >
        <FaStar
          className={`${isFilled ? 'text-primary' : 'text-background-lighter'} ${isHalfFilled ? 'opacity-50' : ''}`}
        />
      </button>
    )
  })

  return (
    <div className={`flex items-center gap-1 ${className}`} role="img" aria-label={`Rating: ${rating} out of 5`}>
      {stars}
    </div>
  )
}



