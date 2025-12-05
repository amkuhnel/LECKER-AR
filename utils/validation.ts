/**
 * Validation utility functions
 * 
 * This module provides validation functions for user inputs,
 * ensuring data integrity and security throughout the application.
 */

/**
 * Validates email format
 * 
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid, false otherwise
 * 
 * @example
 * ```typescript
 * if (validateEmail('user@example.com')) {
 *   // Email is valid
 * }
 * ```
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validates password strength
 * 
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets requirements, false otherwise
 * 
 * @example
 * ```typescript
 * if (validatePassword('MySecure123!')) {
 *   // Password is strong enough
 * }
 * ```
 */
export function validatePassword(password: string): boolean {
  // Minimum 6 characters for MVP
  return password.length >= 6
}

/**
 * Validates username format
 * 
 * @param {string} username - Username to validate
 * @returns {boolean} True if username is valid, false otherwise
 * 
 * @example
 * ```typescript
 * if (validateUsername('shadowlynx')) {
 *   // Username is valid
 * }
 * ```
 */
export function validateUsername(username: string): boolean {
  // Alphanumeric and underscore, 3-20 characters
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/
  return usernameRegex.test(username)
}

/**
 * Validates postal code format (Argentina)
 * 
 * @param {string} postalCode - Postal code to validate
 * @returns {boolean} True if postal code is valid, false otherwise
 * 
 * @example
 * ```typescript
 * if (validatePostalCode('B1636FSB')) {
 *   // Postal code is valid
 * }
 * ```
 */
export function validatePostalCode(postalCode: string): boolean {
  // Argentine postal codes: letter + 4 digits + 3 letters
  const postalCodeRegex = /^[A-Z]\d{4}[A-Z]{3}$/
  return postalCodeRegex.test(postalCode.toUpperCase())
}

/**
 * Validates rating value
 * 
 * @param {number} rating - Rating to validate
 * @returns {boolean} True if rating is valid (1-5), false otherwise
 * 
 * @example
 * ```typescript
 * if (validateRating(4.5)) {
 *   // Rating is valid
 * }
 * ```
 */
export function validateRating(rating: number): boolean {
  return rating >= 1 && rating <= 5
}

/**
 * Validates required string field
 * 
 * @param {string} value - Value to validate
 * @param {number} [minLength=1] - Minimum length required
 * @returns {boolean} True if value is valid, false otherwise
 * 
 * @example
 * ```typescript
 * if (validateRequired('Some text', 3)) {
 *   // Field is valid
 * }
 * ```
 */
export function validateRequired(value: string, minLength: number = 1): boolean {
  return value.trim().length >= minLength
}



