'use client'

import React from 'react'

/**
 * Profile tab type
 * 
 * @type ProfileTab
 */
type ProfileTab = 'profile' | 'following' | 'followers'

/**
 * ProfileTabs component props
 * 
 * @interface ProfileTabsProps
 * @property {ProfileTab} activeTab - Currently active tab
 * @property {Function} onTabChange - Tab change handler
 * @property {number} followingCount - Number of users being followed
 * @property {number} followersCount - Number of followers
 */
interface ProfileTabsProps {
  activeTab: ProfileTab
  onTabChange: (tab: ProfileTab) => void
  followingCount: number
  followersCount: number
}

/**
 * Profile tabs component
 * 
 * Displays navigation tabs for profile sections: My Profile, Following, Followers.
 * 
 * @param {ProfileTabsProps} props - Component props
 * @returns {JSX.Element} Profile tabs element
 * 
 * @example
 * ```tsx
 * <ProfileTabs
 *   activeTab="profile"
 *   onTabChange={setActiveTab}
 *   followingCount={10}
 *   followersCount={11}
 * />
 * ```
 */
export default function ProfileTabs({
  activeTab,
  onTabChange,
  followingCount,
  followersCount,
}: ProfileTabsProps): JSX.Element {
  return (
    <div className="flex gap-2 px-4 py-3 bg-background">
      <button
        onClick={() => onTabChange('profile')}
        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
          activeTab === 'profile'
            ? 'bg-background-light text-text border-2 border-primary'
            : 'bg-background-light text-text-secondary border-2 border-background-lighter'
        }`}
      >
        Mi Perfil
      </button>
      <button
        onClick={() => onTabChange('following')}
        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
          activeTab === 'following'
            ? 'bg-background-light text-text border-2 border-primary'
            : 'bg-background-light text-text-secondary border-2 border-background-lighter'
        }`}
      >
        {followingCount} Seguidos
      </button>
      <button
        onClick={() => onTabChange('followers')}
        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
          activeTab === 'followers'
            ? 'bg-background-light text-text border-2 border-primary'
            : 'bg-background-light text-text-secondary border-2 border-background-lighter'
        }`}
      >
        {followersCount} Seguidores
      </button>
    </div>
  )
}



