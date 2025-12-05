import React from 'react'
import Link from 'next/link'
import { FaArrowLeft, FaHeart, FaCog } from 'react-icons/fa'
import type { User } from '@/types'

/**
 * ProfileHeader component props
 * 
 * @interface ProfileHeaderProps
 * @property {User} user - User data to display
 * @property {Function} [onBack] - Back button handler
 */
interface ProfileHeaderProps {
  user: User
  onBack?: () => void
}

/**
 * Profile header component
 * 
 * Displays user profile information in an orange banner with profile picture,
 * name, review count, and level.
 * 
 * @param {ProfileHeaderProps} props - Component props
 * @returns {JSX.Element} Profile header element
 * 
 * @example
 * ```tsx
 * <ProfileHeader
 *   user={currentUser}
 *   onBack={() => router.back()}
 * />
 * ```
 */
export default function ProfileHeader({ user, onBack }: ProfileHeaderProps): JSX.Element {
  return (
    <div className="bg-primary px-4 py-6">
      <div className="flex items-center gap-4 mb-4">
        {onBack && (
          <button
            onClick={onBack}
            className="text-white hover:text-background-light transition-colors"
            aria-label="Volver"
          >
            <FaArrowLeft className="text-xl" />
          </button>
        )}
        <div className="w-16 h-16 rounded-full bg-background-light flex items-center justify-center overflow-hidden flex-shrink-0">
          {user.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.username}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl">👤</span>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-white">{user.username}</h1>
          <p className="text-white text-sm opacity-90">
            {user.reviewCount} reseñas
          </p>
          <p className="text-white text-sm opacity-90">
            Lecker Lvl: {user.leckerLevel}
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-white hover:text-background-light transition-colors">
            <FaHeart className="text-xl" />
          </button>
          <Link
            href="/configuracion"
            className="text-white hover:text-background-light transition-colors"
          >
            <FaCog className="text-xl" />
          </Link>
        </div>
      </div>
    </div>
  )
}



