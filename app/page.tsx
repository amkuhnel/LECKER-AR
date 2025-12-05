import { redirect } from 'next/navigation'

/**
 * Root page component
 * 
 * Redirects to login page if user is not authenticated,
 * otherwise redirects to home page.
 * 
 * @returns {Promise<never>} Redirects to appropriate page
 * 
 * @example
 * ```tsx
 * // This component automatically redirects based on auth state
 * <RootPage />
 * ```
 */
export default async function RootPage(): Promise<never> {
  // TODO: Check authentication state
  // For now, redirect to login
  redirect('/login')
}



