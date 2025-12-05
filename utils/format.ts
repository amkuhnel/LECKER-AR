/**
 * Formatting utility functions
 * 
 * This module provides formatting functions for dates, numbers,
 * and other data types to ensure consistent display throughout the application.
 */

/**
 * Formats date to relative time string (e.g., "2d", "1 semana")
 * 
 * @param {Date} date - Date to format
 * @returns {string} Formatted relative time string
 * 
 * @example
 * ```typescript
 * const formatted = formatRelativeTime(new Date('2024-01-10'))
 * // Returns: "5d" if today is 2024-01-15
 * ```
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

  if (diffInDays === 0) {
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
    if (diffInHours === 0) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
      return diffInMinutes <= 1 ? 'Ahora' : `${diffInMinutes}m`
    }
    return `${diffInHours}h`
  }

  if (diffInDays < 7) {
    return `${diffInDays}d`
  }

  const diffInWeeks = Math.floor(diffInDays / 7)
  if (diffInWeeks < 4) {
    return `${diffInWeeks} semana${diffInWeeks > 1 ? 's' : ''}`
  }

  const diffInMonths = Math.floor(diffInDays / 30)
  return `${diffInMonths} mes${diffInMonths > 1 ? 'es' : ''}`
}

/**
 * Formats date to DD/MM/YYYY format
 * 
 * @param {Date} date - Date to format
 * @returns {string} Formatted date string
 * 
 * @example
 * ```typescript
 * const formatted = formatDate(new Date('2024-01-15'))
 * // Returns: "15/01/2024"
 * ```
 */
export function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

/**
 * Formats currency amount (Argentine pesos)
 * 
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 * 
 * @example
 * ```typescript
 * const formatted = formatCurrency(2500)
 * // Returns: "$2.500"
 * ```
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Formats rating to display string
 * 
 * @param {number} rating - Rating value (1-5)
 * @returns {string} Formatted rating string
 * 
 * @example
 * ```typescript
 * const formatted = formatRating(4.8)
 * // Returns: "4.8"
 * ```
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

/**
 * Formats distance in kilometers
 * 
 * @param {number} distanceKm - Distance in kilometers
 * @returns {string} Formatted distance string
 * 
 * @example
 * ```typescript
 * const formatted = formatDistance(2.5)
 * // Returns: "2.5 km"
 * ```
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`
  }
  return `${distanceKm.toFixed(1)} km`
}



