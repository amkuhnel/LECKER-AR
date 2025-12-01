'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import ProfileHeader from '@/components/perfil/ProfileHeader'
import ProfileTabs from '@/components/perfil/ProfileTabs'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import StarRating from '@/components/common/StarRating'
import Carousel from '@/components/common/Carousel'
import type { User, Review } from '@/types'
import { formatRelativeTime, formatRating } from '@/utils/format'

/**
 * Profile tab type
 * 
 * @type ProfileTab
 */
type ProfileTab = 'profile' | 'following' | 'followers'

/**
 * Profile page component
 * 
 * Main profile page displaying user information, bio, map, favorites,
 * main categories, and activity. Includes tabs for following/followers.
 * 
 * @returns {JSX.Element} Profile page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /perfil route
 * ```
 */
export default function PerfilPage(): JSX.Element {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [activeTab, setActiveTab] = useState<ProfileTab>('profile')
  const [isEditingBio, setIsEditingBio] = useState(false)
  const [bio, setBio] = useState(user?.bio || '')
  const [reviews, setReviews] = useState<Review[]>([])
  const [following, setFollowing] = useState<User[]>([])
  const [followers, setFollowers] = useState<User[]>([])

  useEffect(() => {
    // Wait for auth to finish loading before checking
    if (authLoading) return

    if (!user) {
      router.push('/login')
      return
    }

    setBio(user.bio || '')

    // Load reviews from localStorage
    const storedReviews = JSON.parse(localStorage.getItem('lecker_reviews') || '[]')
    const userReviews = storedReviews.filter((r: Review) => r.userId === user.id)
    setReviews(userReviews)

    // TODO: Load following and followers from API
    // Mock data for MVP
    setFollowing([])
    setFollowers([])
  }, [user, authLoading, router])

  /**
   * Handle bio save
   * 
   * @returns {void}
   */
  const handleSaveBio = (): void => {
    // TODO: Save bio to API
    if (user) {
      const updatedUser = { ...user, bio }
      localStorage.setItem('lecker_user', JSON.stringify(updatedUser))
    }
    setIsEditingBio(false)
  }

  // Show loading state while auth is loading
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-secondary">Cargando...</p>
      </div>
    )
  }

  if (!user) {
    return <></>
  }

  const mainCategories = user.mainCategories.map((category) => ({
    name: category,
    reviewCount: reviews.filter((r) => r.category === category).length,
  }))

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Lecker" />
      <ProfileHeader user={user} onBack={() => router.push('/home')} />
      <ProfileTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        followingCount={following.length}
        followersCount={followers.length}
      />

      {activeTab === 'profile' && (
        <div className="px-4 py-6 space-y-6">
          {/* About me section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-primary">Un poco sobre mí</h2>
              <Button variant="outline" className="text-sm">
                Mi Mapa
              </Button>
            </div>
            {isEditingBio ? (
              <div className="space-y-2">
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Escribe algo sobre ti..."
                  className="w-full px-4 py-3 rounded-lg bg-white text-background placeholder-text-muted border border-background-lighter focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                />
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    onClick={handleSaveBio}
                    className="flex-1"
                  >
                    Guardar
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setBio(user.bio || '')
                      setIsEditingBio(false)
                    }}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setIsEditingBio(true)}
                className="px-4 py-3 rounded-lg bg-white text-background border border-background-lighter cursor-pointer hover:border-primary transition-colors"
              >
                {bio || 'Soy fanático de los bodegones y de compartir momentos con mis amigos. El mejor menu: una buena milanesa con papas'}
              </div>
            )}
          </div>

          {/* Main categories */}
          {mainCategories.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-primary mb-4">Categorías principales</h2>
              <Carousel>
                {mainCategories.map((category) => (
                  <div key={category.name} className="flex-shrink-0 w-32">
                    <div className="w-32 h-32 rounded-full bg-background-light mb-2 overflow-hidden flex items-center justify-center">
                      <span className="text-4xl">🍝</span>
                    </div>
                    <p className="text-sm text-text text-center">{category.name}</p>
                    <p className="text-xs text-text-secondary text-center">
                      {category.reviewCount} reseñas
                    </p>
                  </div>
                ))}
              </Carousel>
            </div>
          )}

          {/* Recent activity */}
          {reviews.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-primary mb-4">Actividad reciente</h2>
              <div className="space-y-4">
                {reviews.slice(0, 5).map((review) => (
                  <div
                    key={review.id}
                    className="flex gap-4 p-4 bg-background-light rounded-lg"
                  >
                    <div className="w-12 h-12 rounded-full bg-background-lighter flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">👤</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-primary font-medium">
                        {review.businessName} {formatRelativeTime(new Date(review.date))}
                      </p>
                      <p className="text-text text-sm">
                        Has dejado una nueva reseña
                      </p>
                      <p className="text-text-secondary text-sm">
                        Puntaje: {formatRating(review.overallRating)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'following' && (
        <div className="px-4 py-6">
          <p className="text-text-secondary text-center py-8">
            {following.length === 0
              ? 'No estás siguiendo a nadie aún'
              : `${following.length} usuarios seguidos`}
          </p>
          {/* TODO: Display following list */}
        </div>
      )}

      {activeTab === 'followers' && (
        <div className="px-4 py-6">
          <p className="text-text-secondary text-center py-8">
            {followers.length === 0
              ? 'Aún no tienes seguidores'
              : `${followers.length} seguidores`}
          </p>
          {/* TODO: Display followers list */}
        </div>
      )}

      <NavigationBar />
    </div>
  )
}

