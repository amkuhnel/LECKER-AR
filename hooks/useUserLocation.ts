import { useState, useEffect } from 'react'
import type { UserLocation } from '@/types'

/**
 * Custom hook for managing user location
 * 
 * Provides user location state and methods to save/load location.
 * Uses localStorage for persistence in this MVP version.
 * 
 * @returns {Object} Location state and methods
 * @returns {UserLocation | null} returns.location - Current user location
 * @returns {boolean} returns.isLoading - Whether location is being loaded
 * @returns {Function} returns.saveLocation - Function to save location
 * @returns {Function} returns.clearLocation - Function to clear location
 * 
 * @example
 * ```tsx
 * function LocationForm() {
 *   const { location, saveLocation } = useUserLocation()
 *   
 *   const handleSubmit = (locationData: UserLocation) => {
 *     saveLocation(locationData)
 *   }
 *   
 *   return <form onSubmit={handleSubmit}>...</form>
 * }
 * ```
 */
export function useUserLocation() {
  const [location, setLocation] = useState<UserLocation | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load location from localStorage on mount
    const storedLocation = localStorage.getItem('lecker_user_location')
    if (storedLocation) {
      try {
        const parsedLocation = JSON.parse(storedLocation)
        setLocation(parsedLocation)
      } catch (error) {
        console.error('Error parsing stored location:', error)
        localStorage.removeItem('lecker_user_location')
      }
    }
    setIsLoading(false)
  }, [])

  /**
   * Save user location
   * 
   * @param {UserLocation} locationData - Location data to save
   * @returns {void}
   * 
   * @example
   * ```tsx
   * saveLocation({
   *   street: 'Nogoyá',
   *   number: '670',
   *   neighborhood: 'Olivos',
   *   postalCode: 'B1636FSB',
   *   city: 'Olivos',
   *   province: 'Buenos Aires'
   * })
   * ```
   */
  const saveLocation = (locationData: UserLocation): void => {
    localStorage.setItem('lecker_user_location', JSON.stringify(locationData))
    setLocation(locationData)
  }

  /**
   * Clear user location
   * 
   * Removes stored location data.
   * 
   * @returns {void}
   * 
   * @example
   * ```tsx
   * <button onClick={clearLocation}>Limpiar ubicación</button>
   * ```
   */
  const clearLocation = (): void => {
    localStorage.removeItem('lecker_user_location')
    setLocation(null)
  }

  return {
    location,
    isLoading,
    saveLocation,
    clearLocation,
  }
}



