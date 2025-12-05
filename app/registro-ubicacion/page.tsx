'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUserLocation } from '@/hooks/useUserLocation'
import { validateRequired, validatePostalCode } from '@/utils/validation'
import type { UserLocation } from '@/types'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Header from '@/components/common/Header'

/**
 * Location registration page component
 * 
 * Second step after account creation where users enter their location
 * information: street, number, neighborhood, postal code, city, and province.
 * 
 * @returns {JSX.Element} Location registration page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /registro-ubicacion route
 * ```
 */
export default function RegistroUbicacionPage(): JSX.Element {
  const router = useRouter()
  const { saveLocation } = useUserLocation()
  const [formData, setFormData] = useState<Omit<UserLocation, 'latitude' | 'longitude'>>({
    street: '',
    number: '',
    neighborhood: '',
    postalCode: '',
    city: '',
    province: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  /**
   * Handle input change
   * 
   * @param {string} field - Field name to update
   * @param {string} value - New field value
   * @returns {void}
   */
  const handleInputChange = (field: keyof typeof formData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  /**
   * Handle form submission
   * 
   * Validates location data and saves it, then redirects to home.
   * 
   * @param {React.FormEvent} e - Form submit event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setError('')

    // Validate all required fields
    if (!validateRequired(formData.street)) {
      setError('La calle es requerida')
      return
    }

    if (!validateRequired(formData.number)) {
      setError('El número es requerido')
      return
    }

    if (!validateRequired(formData.neighborhood)) {
      setError('El barrio es requerido')
      return
    }

    if (!validatePostalCode(formData.postalCode)) {
      setError('El código postal debe tener el formato correcto (ej: B1636FSB)')
      return
    }

    if (!validateRequired(formData.city)) {
      setError('La ciudad es requerida')
      return
    }

    if (!validateRequired(formData.province)) {
      setError('La provincia es requerida')
      return
    }

    setIsLoading(true)

    try {
      const locationData: UserLocation = {
        ...formData,
        // TODO: Get actual coordinates from geocoding service
        latitude: -34.5074, // Mock coordinates for Olivos
        longitude: -58.4873,
      }

      saveLocation(locationData)
      router.push('/home')
    } catch (err) {
      setError('Error al guardar la ubicación. Por favor intenta nuevamente.')
      console.error('Location save error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header title="Lecker" />

      <div className="flex-1 px-4 py-6 max-w-md mx-auto w-full">
        {/* Title */}
        <h1 className="text-3xl font-bold text-primary mb-4">
          Lecker AR
        </h1>

        {/* Instructions */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-text mb-2">
            Crear una cuenta
          </h2>
          <p className="text-text-secondary text-sm">
            Ingresa tus datos de ubicación para que podamos brindarte una mejor experiencia
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <Input
            label="Calle"
            type="text"
            placeholder="Nombre de la calle"
            value={formData.street}
            onChange={(e) => handleInputChange('street', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Número"
            type="text"
            placeholder="Número"
            value={formData.number}
            onChange={(e) => handleInputChange('number', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Barrio"
            type="text"
            placeholder="Barrio"
            value={formData.neighborhood}
            onChange={(e) => handleInputChange('neighborhood', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Código Postal"
            type="text"
            placeholder="Código Postal"
            value={formData.postalCode}
            onChange={(e) => handleInputChange('postalCode', e.target.value.toUpperCase())}
            required
            disabled={isLoading}
          />

          <Input
            label="Ciudad"
            type="text"
            placeholder="Ciudad"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Provincia"
            type="text"
            placeholder="Provincia"
            value={formData.province}
            onChange={(e) => handleInputChange('province', e.target.value)}
            required
            disabled={isLoading}
          />

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          {/* Separator */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-background-lighter"></div>
            <div className="px-4">
              <div className="w-2 h-2 rounded-full bg-background-lighter"></div>
            </div>
            <div className="flex-1 border-t border-background-lighter"></div>
          </div>

          {/* Terms and conditions */}
          <p className="text-text-secondary text-xs text-center mb-6">
            Al hacer clic en continuar, aceptas nuestros{' '}
            <Link href="/terminos" className="text-primary underline">
              Términos de Servicio
            </Link>{' '}
            y nuestra{' '}
            <Link href="/privacidad" className="text-primary underline">
              Política de Privacidad
            </Link>
          </p>

          {/* Action buttons */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
              disabled={isLoading}
              className="flex-1"
            >
              Atrás
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? 'Guardando...' : 'Continuar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}



