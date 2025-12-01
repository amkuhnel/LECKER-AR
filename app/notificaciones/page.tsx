'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Header from '@/components/common/Header'
import NavigationBar from '@/components/common/NavigationBar'
import type { Notification } from '@/types'
import { formatRelativeTime } from '@/utils/format'

/**
 * Notifications page component
 * 
 * Displays activity from followed users: new reviews, new followers, etc.
 * 
 * @returns {JSX.Element} Notifications page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /notificaciones route
 * ```
 */
export default function NotificacionesPage(): JSX.Element {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    // Wait for auth to finish loading before checking
    if (authLoading) return

    if (!user) {
      router.push('/login')
      return
    }

    // Load notifications from localStorage
    const storedNotifications = JSON.parse(
      localStorage.getItem('lecker_notifications') || '[]'
    )
    const userNotifications = storedNotifications.filter(
      (n: Notification) => n.userId === user.id
    )
    setNotifications(userNotifications.sort((a: Notification, b: Notification) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    ))
  }, [user, authLoading, router])

  /**
   * Mark notification as read
   * 
   * @param {string} notificationId - Notification ID to mark as read
   * @returns {void}
   */
  const markAsRead = (notificationId: string): void => {
    const updatedNotifications = notifications.map((notif) =>
      notif.id === notificationId ? { ...notif, isRead: true } : notif
    )
    setNotifications(updatedNotifications)
    
    // Update localStorage
    const allNotifications = JSON.parse(
      localStorage.getItem('lecker_notifications') || '[]'
    )
    const updatedAll = allNotifications.map((n: Notification) =>
      n.id === notificationId ? { ...n, isRead: true } : n
    )
    localStorage.setItem('lecker_notifications', JSON.stringify(updatedAll))
  }

  /**
   * Get notification icon based on type
   * 
   * @param {Notification['type']} type - Notification type
   * @returns {string} Emoji icon
   */
  const getNotificationIcon = (type: Notification['type']): string => {
    switch (type) {
      case 'new_review':
        return '⭐'
      case 'new_follower':
        return '👤'
      case 'review_liked':
        return '❤️'
      case 'new_message':
        return '💬'
      default:
        return '🔔'
    }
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

  const unreadCount = notifications.filter((n) => !n.isRead).length

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Notificaciones" />
      
      <div className="px-4 py-6">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">No tienes notificaciones</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                onClick={() => {
                  markAsRead(notification.id)
                  
                  // Navigate based on notification type
                  if (notification.relatedReviewId) {
                    router.push(`/reseña/${notification.relatedReviewId}`)
                  } else if (notification.relatedUserId) {
                    router.push(`/usuario/${notification.relatedUserId}`)
                  } else if (notification.relatedBusinessId) {
                    router.push(`/negocio/${notification.relatedBusinessId}`)
                  }
                }}
                className={`w-full flex items-start gap-4 p-4 rounded-lg transition-colors text-left ${
                  notification.isRead
                    ? 'bg-background-light'
                    : 'bg-primary bg-opacity-10 border border-primary'
                }`}
              >
                <div className="text-2xl flex-shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-text mb-1">{notification.title}</h3>
                  <p className="text-sm text-text-secondary mb-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-text-muted">
                    {formatRelativeTime(notification.timestamp)}
                  </p>
                </div>
                {!notification.isRead && (
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <NavigationBar />
    </div>
  )
}

