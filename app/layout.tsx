import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lecker AR - Red Social de Reseñas Gastronómicas',
  description: 'Descubre y comparte las mejores experiencias gastronómicas de Argentina',
  manifest: '/manifest.json',
  themeColor: '#FF6B35',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
}

/**
 * Root layout component for the Lecker AR application
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @returns {JSX.Element} Root layout element
 * 
 * @example
 * ```tsx
 * <RootLayout>
 *   <YourPage />
 * </RootLayout>
 * ```
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <html lang="es">
      <body className="bg-background text-text min-h-screen">
        {children}
      </body>
    </html>
  )
}



