'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import StarRating from '@/components/common/StarRating'
import type { Review, ReviewItem, BusinessExtras } from '@/types'
import { validateRequired, validateRating } from '@/utils/validation'
import { formatDate } from '@/utils/format'

/**
 * New review page component
 * 
 * Allows users to create a new review for a business with all required
 * information: business name, address, photos, ratings, items, price, and comment.
 * 
 * @returns {JSX.Element} New review page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /nueva-resena route
 * ```
 */
export default function NuevaResenaPage(): JSX.Element {
  const router = useRouter()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    businessName: '',
    address: '',
    date: new Date(),
    overallRating: 0,
    serviceRating: 0,
    comment: '',
    category: '',
    averagePrice: '',
    isFavorite: false,
    extras: {
      petFriendly: false,
      celiacFriendly: false,
      veganFriendly: false,
      idealForDates: false,
      idealForFriends: false,
      idealForFamily: false,
    } as BusinessExtras,
    items: [] as ReviewItem[],
    imageUrls: [] as string[],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  /**
   * Handle input change
   * 
   * @param {string} field - Field name to update
   * @param {any} value - New field value
   * @returns {void}
   */
  const handleInputChange = (field: string, value: any): void => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  /**
   * Handle extras toggle
   * 
   * @param {keyof BusinessExtras} extra - Extra field to toggle
   * @returns {void}
   */
  const handleExtraToggle = (extra: keyof BusinessExtras): void => {
    setFormData((prev) => ({
      ...prev,
      extras: { ...prev.extras, [extra]: !prev.extras[extra] },
    }))
  }

  /**
   * Handle add item
   * 
   * @returns {void}
   */
  const handleAddItem = (): void => {
    const newItem: ReviewItem = {
      id: `item-${Date.now()}`,
      name: '',
      description: '',
      rating: 0,
    }
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }))
  }

  /**
   * Handle item change
   * 
   * @param {string} itemId - Item ID to update
   * @param {string} field - Field name to update
   * @param {any} value - New field value
   * @returns {void}
   */
  const handleItemChange = (itemId: string, field: string, value: any): void => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    }))
  }

  /**
   * Handle form submission
   * 
   * Validates and saves the review.
   * 
   * @param {React.FormEvent} e - Form submit event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setError('')

    // Validate required fields
    if (!validateRequired(formData.businessName)) {
      setError('El nombre del lugar es requerido')
      return
    }

    if (!validateRequired(formData.address)) {
      setError('La dirección es requerida')
      return
    }

    if (!validateRating(formData.overallRating)) {
      setError('Debes seleccionar una puntuación general')
      return
    }

    if (!validateRating(formData.serviceRating)) {
      setError('Debes seleccionar una puntuación de servicio')
      return
    }

    if (!validateRequired(formData.comment)) {
      setError('La reseña es requerida')
      return
    }

    if (!validateRequired(formData.category)) {
      setError('La categoría es requerida')
      return
    }

    setIsLoading(true)

    try {
      // TODO: Save review to API
      const review: Review = {
        id: `review-${Date.now()}`,
        userId: user?.id || '',
        businessId: `biz-${Date.now()}`,
        businessName: formData.businessName,
        date: formData.date,
        location: formData.address,
        overallRating: formData.overallRating,
        serviceRating: formData.serviceRating,
        comment: formData.comment,
        category: formData.category,
        averagePrice: parseFloat(formData.averagePrice) || 0,
        extras: formData.extras,
        isFavorite: formData.isFavorite,
        items: formData.items.filter((item) => item.name && item.rating > 0),
        imageUrls: formData.imageUrls,
      }

      // Save to localStorage for MVP
      const reviews = JSON.parse(localStorage.getItem('lecker_reviews') || '[]')
      reviews.push(review)
      localStorage.setItem('lecker_reviews', JSON.stringify(reviews))

      router.push('/home')
    } catch (err) {
      setError('Error al guardar la reseña. Por favor intenta nuevamente.')
      console.error('Review save error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const categories = ['Pastas', 'Hamburguesas', 'Cafés', 'Bodegón', 'Empanadas', 'Pizza', 'Asado', 'Sushi']

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Nombre del lugar" showMenu={false} />

      <div className="px-4 py-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Fecha</label>
            <Input
              type="date"
              value={formatDate(formData.date)}
              onChange={(e) => {
                const date = e.target.value ? new Date(e.target.value) : new Date()
                handleInputChange('date', date)
              }}
              className="w-48"
            />
          </div>

          {/* Location */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Ubicación</label>
            <Input
              type="text"
              placeholder="Calle NRO, código postal etc"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="w-64"
              required
            />
          </div>

          {/* Overall Rating */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Puntuación</label>
            <StarRating
              rating={formData.overallRating}
              interactive
              onRatingChange={(rating) => handleInputChange('overallRating', rating)}
            />
          </div>

          {/* Review Comment */}
          <div>
            <label className="text-text font-medium mb-2 block">Reseña</label>
            <textarea
              placeholder="Tu comentario..."
              value={formData.comment}
              onChange={(e) => handleInputChange('comment', e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white text-background placeholder-text-muted border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
              required
            />
          </div>

          {/* Category */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Categoría</label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="px-4 py-3 rounded-lg bg-white text-background border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">Seleccionar categoría</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Service Rating */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Servicio</label>
            <StarRating
              rating={formData.serviceRating}
              interactive
              onRatingChange={(rating) => handleInputChange('serviceRating', rating)}
            />
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <label className="text-text font-medium">Precio</label>
            <Input
              type="number"
              placeholder="Ingresa monto..."
              value={formData.averagePrice}
              onChange={(e) => handleInputChange('averagePrice', e.target.value)}
              className="w-48"
            />
          </div>

          {/* Extras */}
          <div>
            <label className="text-text font-medium mb-2 block">Extras</label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(formData.extras).map(([key, value]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleExtraToggle(key as keyof BusinessExtras)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    value
                      ? 'bg-primary text-white'
                      : 'bg-background-light text-text-secondary border border-background-lighter'
                  }`}
                >
                  {key === 'petFriendly' && 'Pet Friendly'}
                  {key === 'celiacFriendly' && 'Celiaco'}
                  {key === 'veganFriendly' && 'Vegano'}
                  {key === 'idealForDates' && 'Ideal para citas'}
                  {key === 'idealForFriends' && 'Juntada con amigos'}
                  {key === 'idealForFamily' && 'En familia'}
                </button>
              ))}
            </div>
          </div>

          {/* Items Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-text font-bold">ARTÍCULOS</h3>
              <span className="text-text-secondary text-sm">DESCRIPCIÓN</span>
            </div>

            {formData.items.map((item) => (
              <div key={item.id} className="flex gap-4 mb-4 p-4 bg-background-light rounded-lg">
                <div className="w-20 h-20 bg-background-lighter rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🍽️</span>
                </div>
                <div className="flex-1">
                  <Input
                    placeholder="Nombre del producto"
                    value={item.name}
                    onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                    className="mb-2"
                  />
                  <textarea
                    placeholder="Descripción"
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-white text-background placeholder-text-muted border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary text-sm min-h-[60px]"
                  />
                </div>
                <div className="flex items-center">
                  <StarRating
                    rating={item.rating}
                    interactive
                    onRatingChange={(rating) => handleItemChange(item.id, 'rating', rating)}
                    size="sm"
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddItem}
              className="w-full py-3 border-2 border-dashed border-background-lighter rounded-lg text-text-secondary hover:border-primary hover:text-primary transition-colors"
            >
              + Agregar artículo
            </button>
          </div>

          {/* Favorite toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="favorite"
              checked={formData.isFavorite}
              onChange={(e) => handleInputChange('isFavorite', e.target.checked)}
              className="w-5 h-5 rounded"
            />
            <label htmlFor="favorite" className="text-text cursor-pointer">
              Marcar como favorito
            </label>
          </div>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Guardando...' : 'Guardar'}
          </Button>
        </form>
      </div>

      <NavigationBar />
    </div>
  )
}



