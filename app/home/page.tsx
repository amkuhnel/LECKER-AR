'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUserLocation } from '@/hooks/useUserLocation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import SearchBar from '@/components/home/SearchBar'
import FilterButtons from '@/components/home/FilterButtons'
import BusinessMap from '@/components/home/BusinessMap'
import Carousel from '@/components/common/Carousel'
import CategoryCard from '@/components/home/CategoryCard'
import BusinessCard from '@/components/home/BusinessCard'
import type { Business, SearchFilters } from '@/types'

/**
 * Home page component
 * 
 * Main entry point after login. Displays search bar, filters, map with nearby
 * businesses, category carousel, and friends' activity carousel.
 * 
 * @returns {JSX.Element} Home page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /home route
 * ```
 */
export default function HomePage(): JSX.Element {
  const router = useRouter()
  const { location } = useUserLocation()
  const { user, isLoading: authLoading } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<SearchFilters>({
    extras: {
      petFriendly: false,
      celiacFriendly: false,
      veganFriendly: false,
      idealForDates: false,
      idealForFriends: false,
      idealForFamily: false,
    },
  })
  const [businesses, setBusinesses] = useState<Business[]>([])

  useEffect(() => {
    // Wait for auth to finish loading before checking
    if (authLoading) return

    // Redirect to login if not authenticated
    if (!user) {
      router.push('/login')
      return
    }
  }, [user, authLoading, router])

  useEffect(() => {
    // TODO: Fetch businesses from API based on location and filters
    // Mock data for MVP
    const mockBusinesses: Business[] = [
      {
        id: 'biz-1',
        name: 'Mi Gusto',
        address: 'Nogoyá 670, Olivos',
        location: {
          street: 'Nogoyá',
          number: '670',
          neighborhood: 'Olivos',
          postalCode: 'B1636FSB',
          city: 'Olivos',
          province: 'Buenos Aires',
          latitude: -34.5074,
          longitude: -58.4873,
        },
        category: 'Empanadas',
        categories: ['Empanadas', 'Bodegón'],
        averageRating: 4.8,
        reviewCount: 150,
        latitude: -34.5074,
        longitude: -58.4873,
        extras: {
          petFriendly: false,
          celiacFriendly: true,
          veganFriendly: false,
          idealForDates: false,
          idealForFriends: true,
          idealForFamily: true,
        },
      },
      {
        id: 'biz-2',
        name: 'Zarpado Café',
        address: 'Av. Libertador 1234',
        location: {
          street: 'Av. Libertador',
          number: '1234',
          neighborhood: 'Olivos',
          postalCode: 'B1636FSB',
          city: 'Olivos',
          province: 'Buenos Aires',
          latitude: -34.5080,
          longitude: -58.4880,
        },
        category: 'Café',
        categories: ['Café', 'Pastelería'],
        averageRating: 4.5,
        reviewCount: 89,
        latitude: -34.5080,
        longitude: -58.4880,
        extras: {
          petFriendly: true,
          celiacFriendly: true,
          veganFriendly: true,
          idealForDates: true,
          idealForFriends: true,
          idealForFamily: false,
        },
      },
    ]

    setBusinesses(mockBusinesses)
  }, [location, filters])

  const categories = [
    { name: 'Pastas', reviewCount: 25 },
    { name: 'Hamburguesas', reviewCount: 18 },
    { name: 'Cafés', reviewCount: 32 },
    { name: 'Bodegón', reviewCount: 15 },
    { name: 'Empanadas', reviewCount: 22 },
  ]

  const friendsBusinesses = businesses.slice(0, 3) // Mock: businesses reviewed by friends

  // Show loading state while auth is loading
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Cargando...</p>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <></>
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Cargando ubicación...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Lecker" />

      <div className="px-4 py-6">
        {/* Search and filters */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
        />
        <div style={{ position: 'relative', zIndex: 100, overflow: 'visible' }}>
          <FilterButtons filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Nearby businesses section */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-text mb-4">
            Tus comercios más cercanos
          </h2>
          <BusinessMap
            businesses={businesses}
            userLatitude={location.latitude || -34.5074}
            userLongitude={location.longitude || -58.4873}
          />
        </div>

        {/* Categories carousel */}
        <div className="mb-8">
          <Carousel title="Categorías">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                reviewCount={category.reviewCount}
                onClick={() => setFilters({ ...filters, category: category.name })}
              />
            ))}
          </Carousel>
        </div>

        {/* Friends' activity */}
        {friendsBusinesses.length > 0 && (
          <div className="mb-8">
            <Carousel title="Actividad de tus amigos">
              {friendsBusinesses.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </Carousel>
          </div>
        )}

        {/* Best in your area */}
        <div className="mb-8">
          <Carousel title="Los mejores de tu zona">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </Carousel>
        </div>
      </div>

      <NavigationBar />
    </div>
  )
}

