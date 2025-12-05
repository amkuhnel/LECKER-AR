/**
 * Core type definitions for Lecker AR application
 * 
 * This module contains all TypeScript interfaces and types used throughout
 * the application for type safety and better developer experience.
 */

/**
 * User account information
 * 
 * @interface User
 * @property {string} id - Unique user identifier
 * @property {string} username - User's chosen username
 * @property {string} email - User's email address
 * @property {string} [profilePicture] - URL to user's profile picture
 * @property {number} reviewCount - Total number of reviews created
 * @property {number} followerCount - Number of users following this user
 * @property {number} followingCount - Number of users this user follows
 * @property {number} leckerLevel - User's level in the app (gamification)
 * @property {string} [bio] - User's biography/description
 * @property {string[]} mainCategories - Top categories user reviews most
 * 
 * @example
 * ```typescript
 * const user: User = {
 *   id: '123',
 *   username: 'shadowlynx',
 *   email: 'user@example.com',
 *   reviewCount: 700,
 *   followerCount: 11,
 *   followingCount: 10,
 *   leckerLevel: 3,
 *   mainCategories: ['Cafés', 'Hamburg.', 'Bodegón']
 * }
 * ```
 */
export interface User {
  id: string
  username: string
  email: string
  profilePicture?: string
  reviewCount: number
  followerCount: number
  followingCount: number
  leckerLevel: number
  bio?: string
  mainCategories: string[]
}

/**
 * User location information
 * 
 * @interface UserLocation
 * @property {string} street - Street name
 * @property {string} number - Street number
 * @property {string} neighborhood - Neighborhood/Barrio
 * @property {string} postalCode - Postal code
 * @property {string} city - City name
 * @property {string} province - Province name
 * @property {number} [latitude] - Geographic latitude
 * @property {number} [longitude] - Geographic longitude
 * 
 * @example
 * ```typescript
 * const location: UserLocation = {
 *   street: 'Nogoyá',
 *   number: '670',
 *   neighborhood: 'Olivos',
 *   postalCode: 'B1636FSB',
 *   city: 'Olivos',
 *   province: 'Buenos Aires'
 * }
 * ```
 */
export interface UserLocation {
  street: string
  number: string
  neighborhood: string
  postalCode: string
  city: string
  province: string
  latitude?: number
  longitude?: number
}

/**
 * Restaurant or business establishment
 * 
 * @interface Business
 * @property {string} id - Unique business identifier
 * @property {string} name - Business name
 * @property {string} address - Full address string
 * @property {UserLocation} location - Detailed location information
 * @property {string} category - Primary category
 * @property {string[]} categories - All applicable categories
 * @property {number} averageRating - Average rating from all reviews
 * @property {number} reviewCount - Total number of reviews
 * @property {string} [imageUrl] - Main image URL
 * @property {number} latitude - Geographic latitude
 * @property {number} longitude - Geographic longitude
 * @property {BusinessExtras} extras - Special features/amenities
 * 
 * @example
 * ```typescript
 * const business: Business = {
 *   id: 'biz-123',
 *   name: 'Mi Gusto',
 *   address: 'Nogoyá 670, Olivos',
 *   category: 'Empanadas',
 *   categories: ['Empanadas', 'Bodegón'],
 *   averageRating: 4.8,
 *   reviewCount: 150,
 *   latitude: -34.5074,
 *   longitude: -58.4873
 * }
 * ```
 */
export interface Business {
  id: string
  name: string
  address: string
  location: UserLocation
  category: string
  categories: string[]
  averageRating: number
  reviewCount: number
  imageUrl?: string
  latitude: number
  longitude: number
  extras: BusinessExtras
}

/**
 * Special features and amenities for businesses
 * 
 * @interface BusinessExtras
 * @property {boolean} petFriendly - Allows pets
 * @property {boolean} celiacFriendly - Celiac-friendly options
 * @property {boolean} veganFriendly - Vegan options available
 * @property {boolean} idealForDates - Good for romantic dates
 * @property {boolean} idealForFriends - Good for friend gatherings
 * @property {boolean} idealForFamily - Family-friendly
 * 
 * @example
 * ```typescript
 * const extras: BusinessExtras = {
 *   petFriendly: true,
 *   celiacFriendly: false,
 *   veganFriendly: true,
 *   idealForDates: true,
 *   idealForFriends: true,
 *   idealForFamily: false
 * }
 * ```
 */
export interface BusinessExtras {
  petFriendly: boolean
  celiacFriendly: boolean
  veganFriendly: boolean
  idealForDates: boolean
  idealForFriends: boolean
  idealForFamily: boolean
}

/**
 * Review created by a user
 * 
 * @interface Review
 * @property {string} id - Unique review identifier
 * @property {string} userId - ID of user who created the review
 * @property {string} businessId - ID of reviewed business
 * @property {string} businessName - Name of reviewed business
 * @property {Date} date - Date when review was created
 * @property {string} location - Address of reviewed business
 * @property {number} overallRating - Overall rating (1-5 stars)
 * @property {number} serviceRating - Service rating (1-5 stars)
 * @property {string} comment - Detailed review text
 * @property {string} category - Business category
 * @property {number} averagePrice - Average price per person
 * @property {BusinessExtras} extras - Applicable extras
 * @property {boolean} isFavorite - Whether user marked as favorite
 * @property {ReviewItem[]} items - Individual items reviewed
 * @property {string[]} imageUrls - URLs of uploaded images
 * 
 * @example
 * ```typescript
 * const review: Review = {
 *   id: 'rev-123',
 *   userId: 'user-456',
 *   businessId: 'biz-123',
 *   businessName: 'Mi Gusto',
 *   date: new Date('2024-01-15'),
 *   location: 'Nogoyá 670, Olivos',
 *   overallRating: 4.8,
 *   serviceRating: 5,
 *   comment: 'Excelente lugar...',
 *   category: 'Empanadas',
 *   averagePrice: 2500,
 *   isFavorite: true,
 *   items: [],
 *   imageUrls: []
 * }
 * ```
 */
export interface Review {
  id: string
  userId: string
  businessId: string
  businessName: string
  date: Date
  location: string
  overallRating: number
  serviceRating: number
  comment: string
  category: string
  averagePrice: number
  extras: BusinessExtras
  isFavorite: boolean
  items: ReviewItem[]
  imageUrls: string[]
}

/**
 * Individual item reviewed within a review
 * 
 * @interface ReviewItem
 * @property {string} id - Unique item identifier
 * @property {string} name - Item name
 * @property {string} description - Item description
 * @property {number} rating - Item-specific rating (1-5 stars)
 * @property {string} [imageUrl] - Item image URL
 * 
 * @example
 * ```typescript
 * const item: ReviewItem = {
 *   id: 'item-123',
 *   name: 'Hamburguesa simple con queso',
 *   description: 'Pequeña para su precio. Viene sin guarnición',
 *   rating: 3,
 *   imageUrl: '/images/burger.jpg'
 * }
 * ```
 */
export interface ReviewItem {
  id: string
  name: string
  description: string
  rating: number
  imageUrl?: string
}

/**
 * Chat message between users
 * 
 * @interface ChatMessage
 * @property {string} id - Unique message identifier
 * @property {string} chatId - ID of the chat conversation
 * @property {string} senderId - ID of user who sent the message
 * @property {string} content - Message text content
 * @property {Date} timestamp - When message was sent
 * @property {boolean} isRead - Whether message has been read
 * 
 * @example
 * ```typescript
 * const message: ChatMessage = {
 *   id: 'msg-123',
 *   chatId: 'chat-456',
 *   senderId: 'user-789',
 *   content: 'Me encantó! tenes que ir',
 *   timestamp: new Date(),
 *   isRead: false
 * }
 * ```
 */
export interface ChatMessage {
  id: string
  chatId: string
  senderId: string
  content: string
  timestamp: Date
  isRead: boolean
}

/**
 * Chat conversation between two users
 * 
 * @interface Chat
 * @property {string} id - Unique chat identifier
 * @property {string} participant1Id - ID of first participant
 * @property {string} participant2Id - ID of second participant
 * @property {ChatMessage[]} messages - All messages in the conversation
 * @property {Date} lastMessageAt - Timestamp of last message
 * @property {User} otherParticipant - Other user's information
 * 
 * @example
 * ```typescript
 * const chat: Chat = {
 *   id: 'chat-123',
 *   participant1Id: 'user-1',
 *   participant2Id: 'user-2',
 *   messages: [],
 *   lastMessageAt: new Date(),
 *   otherParticipant: userData
 * }
 * ```
 */
export interface Chat {
  id: string
  participant1Id: string
  participant2Id: string
  messages: ChatMessage[]
  lastMessageAt: Date
  otherParticipant: User
}

/**
 * Notification for user activity
 * 
 * @interface Notification
 * @property {string} id - Unique notification identifier
 * @property {string} userId - ID of user receiving notification
 * @property {string} type - Type of notification
 * @property {string} title - Notification title
 * @property {string} message - Notification message
 * @property {Date} timestamp - When notification was created
 * @property {boolean} isRead - Whether notification has been read
 * @property {string} [relatedUserId] - ID of user who triggered notification
 * @property {string} [relatedReviewId] - ID of related review
 * @property {string} [relatedBusinessId] - ID of related business
 * 
 * @example
 * ```typescript
 * const notification: Notification = {
 *   id: 'notif-123',
 *   userId: 'user-456',
 *   type: 'new_review',
 *   title: 'Nueva reseña',
 *   message: 'ABCDE ha dejado una nueva reseña',
 *   timestamp: new Date(),
 *   isRead: false,
 *   relatedUserId: 'user-789',
 *   relatedReviewId: 'rev-123'
 * }
 * ```
 */
export interface Notification {
  id: string
  userId: string
  type: 'new_review' | 'new_follower' | 'review_liked' | 'new_message'
  title: string
  message: string
  timestamp: Date
  isRead: boolean
  relatedUserId?: string
  relatedReviewId?: string
  relatedBusinessId?: string
}

/**
 * Search filters for business discovery
 * 
 * @interface SearchFilters
 * @property {string} [category] - Filter by category
 * @property {number} [minRating] - Minimum rating filter
 * @property {number} [maxDistance] - Maximum distance in kilometers
 * @property {BusinessExtras} extras - Filter by special features
 * 
 * @example
 * ```typescript
 * const filters: SearchFilters = {
 *   category: 'Cafés',
 *   minRating: 4,
 *   maxDistance: 5,
 *   extras: {
 *     petFriendly: true,
 *     celiacFriendly: false,
 *     veganFriendly: false,
 *     idealForDates: false,
 *     idealForFriends: false,
 *     idealForFamily: false
 *   }
 * }
 * ```
 */
export interface SearchFilters {
  category?: string
  minRating?: number
  maxDistance?: number
  extras: BusinessExtras
}



