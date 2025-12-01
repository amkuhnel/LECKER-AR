'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { validateUsername, validatePassword } from '@/utils/validation'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'

/**
 * Login/Registration page component
 * 
 * First view of the application where users create their account
 * by entering username and password. Based on the design mockups.
 * 
 * @returns {JSX.Element} Login page element
 * 
 * @example
 * ```tsx
 * // This page is automatically rendered at /login route
 * ```
 */
export default function LoginPage(): JSX.Element {
  const router = useRouter()
  const { register, login, getTestUser } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  /**
   * Handle quick login with test user
   * 
   * @returns {Promise<void>}
   */
  const handleTestUserLogin = async (): Promise<void> => {
    const testUser = getTestUser()
    setUsername(testUser.username)
    setPassword(testUser.password)
    
    setIsLoading(true)
    setError('')

    try {
      const success = await login(testUser.username, testUser.password)

      if (success) {
        // Check if user has location saved
        const hasLocation = localStorage.getItem('lecker_user_location')
        if (hasLocation) {
          router.push('/home')
        } else {
          router.push('/registro-ubicacion')
        }
      } else {
        setError('Error al iniciar sesión. Por favor intenta nuevamente.')
      }
    } catch (err) {
      setError('Error inesperado. Por favor intenta nuevamente.')
      console.error('Test user login error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Handle form submission
   * 
   * Validates inputs and creates/authenticates user account.
   * 
   * @param {React.FormEvent} e - Form submit event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setError('')

    // Validate inputs
    if (!validateUsername(username)) {
      setError('El usuario debe tener entre 3 y 20 caracteres alfanuméricos')
      return
    }

    if (!validatePassword(password)) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    setIsLoading(true)

    try {
      // Register new user (in MVP, registration and login are the same)
      const success = await register(username, password, `${username}@example.com`)

      if (success) {
        // Redirect to location registration
        router.push('/registro-ubicacion')
      } else {
        setError('Error al crear la cuenta. Por favor intenta nuevamente.')
      }
    } catch (err) {
      setError('Error inesperado. Por favor intenta nuevamente.')
      console.error('Registration error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Title */}
        <h1 className="text-4xl font-bold text-primary mb-8 text-center">
          Lecker AR
        </h1>

        {/* Account creation section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-text mb-2">
            Crear una cuenta
          </h2>
          <p className="text-text-secondary text-sm">
            Introduce tu correo electrónico para registrarte en esta aplicación
          </p>
        </div>

        {/* Test user quick login */}
        <div className="mb-6 p-4 bg-primary bg-opacity-10 border border-primary rounded-lg">
          <p className="text-text-secondary text-sm mb-3 text-center">
            <strong className="text-primary">Usuario de prueba:</strong>
          </p>
          <div className="text-center mb-3">
            <p className="text-text text-sm font-mono">
              Usuario: <span className="text-primary">demo</span>
            </p>
            <p className="text-text text-sm font-mono">
              Contraseña: <span className="text-primary">demo123</span>
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleTestUserLogin}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Iniciando sesión...' : '🚀 Usar Usuario de Prueba'}
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <Input
            label="Usuario"
            type="text"
            placeholder="Ingresa tu usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Contraseña"
            type="password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          <p className="text-text-secondary text-xs text-center">
            Al hacer clic en continuar, aceptas nuestros{' '}
            <Link href="/terminos" className="text-primary underline">
              Términos de Servicio
            </Link>{' '}
            y nuestra{' '}
            <Link href="/privacidad" className="text-primary underline">
              Política de Privacidad
            </Link>
          </p>

          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Creando cuenta...' : 'Continuar'}
          </Button>
        </form>
      </div>
    </div>
  )
}

