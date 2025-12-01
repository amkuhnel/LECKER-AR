import { useState, useEffect } from 'react'
import type { User } from '@/types'

/**
 * Authentication state interface
 * 
 * @interface AuthState
 * @property {User | null} user - Current authenticated user
 * @property {boolean} isLoading - Whether auth state is being checked
 * @property {boolean} isAuthenticated - Whether user is authenticated
 */
interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

/**
 * Predefined test user credentials
 * 
 * @constant
 * @type {Object}
 * @property {string} username - Test username
 * @property {string} password - Test password
 */
const TEST_USER = {
  username: 'demo',
  password: 'demo123',
}

/**
 * Custom hook for managing authentication state
 * 
 * Provides user authentication state, login, logout, and registration functions.
 * Uses localStorage for persistence in this MVP version.
 * 
 * @returns {AuthState & { login: Function, logout: Function, register: Function }} Authentication state and methods
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { user, isAuthenticated, login, logout } = useAuth()
 *   
 *   if (!isAuthenticated) {
 *     return <LoginForm onLogin={login} />
 *   }
 *   
 *   return <div>Welcome {user?.username}</div>
 * }
 * ```
 */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem('lecker_user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('lecker_user')
      }
    }
    setIsLoading(false)
  }, [])

  /**
   * Login function
   * 
   * @param {string} username - User's username
   * @param {string} password - User's password
   * @returns {Promise<boolean>} True if login successful, false otherwise
   * @throws {Error} If login fails
   * 
   * @example
   * ```tsx
   * const success = await login('shadowlynx', 'password123')
   * if (success) {
   *   // User is now authenticated
   * }
   * ```
   */
  /**
   * Get test user credentials
   * 
   * @returns {Object} Test user credentials
   */
  const getTestUser = () => TEST_USER

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      // Check if using test user credentials
      const isTestUser = username === TEST_USER.username && password === TEST_USER.password
      
      // TODO: Replace with actual API call
      // For MVP, create mock user
      const mockUser: User = {
        id: isTestUser ? 'test-user-001' : `user-${Date.now()}`,
        username,
        email: `${username}@example.com`,
        reviewCount: isTestUser ? 45 : 0,
        followerCount: isTestUser ? 11 : 0,
        followingCount: isTestUser ? 10 : 0,
        leckerLevel: isTestUser ? 3 : 1,
        mainCategories: isTestUser ? ['Cafés', 'Hamburg.', 'Bodegón'] : [],
        bio: isTestUser ? 'Soy fanático de los bodegones y de compartir momentos con mis amigos. El mejor menu: una buena milanesa con papas' : undefined,
      }

      localStorage.setItem('lecker_user', JSON.stringify(mockUser))
      setUser(mockUser)
      return true
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  /**
   * Register new user
   * 
   * @param {string} username - Desired username
   * @param {string} password - User's password
   * @param {string} email - User's email address
   * @returns {Promise<boolean>} True if registration successful, false otherwise
   * @throws {Error} If registration fails
   * 
   * @example
   * ```tsx
   * const success = await register('newuser', 'password123', 'user@example.com')
   * if (success) {
   *   // User registered and logged in
   * }
   * ```
   */
  const register = async (
    username: string,
    password: string,
    email: string
  ): Promise<boolean> => {
    try {
      // TODO: Replace with actual API call
      const mockUser: User = {
        id: `user-${Date.now()}`,
        username,
        email,
        reviewCount: 0,
        followerCount: 0,
        followingCount: 0,
        leckerLevel: 1,
        mainCategories: [],
      }

      localStorage.setItem('lecker_user', JSON.stringify(mockUser))
      setUser(mockUser)
      return true
    } catch (error) {
      console.error('Registration error:', error)
      return false
    }
  }

  /**
   * Logout function
   * 
   * Clears user session and removes stored user data.
   * 
   * @returns {void}
   * 
   * @example
   * ```tsx
   * <button onClick={logout}>Cerrar sesión</button>
   * ```
   */
  const logout = (): void => {
    localStorage.removeItem('lecker_user')
    setUser(null)
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    getTestUser,
  }
}

