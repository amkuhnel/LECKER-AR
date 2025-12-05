'use client'

import React, { useRef } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

/**
 * Carousel component props
 * 
 * @interface CarouselProps
 * @property {React.ReactNode} children - Carousel items
 * @property {string} [title] - Optional title for the carousel
 * @property {string} [className] - Additional CSS classes
 */
interface CarouselProps {
  children: React.ReactNode
  title?: string
  className?: string
}

/**
 * Horizontal scrollable carousel component
 * 
 * Provides a Netflix-style horizontal scrolling carousel with
 * navigation arrows and smooth scrolling.
 * 
 * @param {CarouselProps} props - Component props
 * @returns {JSX.Element} Carousel element
 * 
 * @example
 * ```tsx
 * <Carousel title="Categorías">
 *   <CategoryCard name="Pastas" />
 *   <CategoryCard name="Hamburguesas" />
 *   <CategoryCard name="Cafés" />
 * </Carousel>
 * ```
 */
export default function Carousel({
  children,
  title,
  className = '',
}: CarouselProps): JSX.Element {
  const scrollRef = useRef<HTMLDivElement>(null)

  /**
   * Scroll carousel left
   * 
   * @returns {void}
   */
  const scrollLeft = (): void => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' })
    }
  }

  /**
   * Scroll carousel right
   * 
   * @returns {void}
   */
  const scrollRight = (): void => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' })
    }
  }

  return (
    <div className={`w-full ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4 px-4">
          <h2 className="text-lg font-bold text-text">{title}</h2>
          <FaChevronRight className="text-text-secondary" />
        </div>
      )}
      <div className="relative">
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background-light bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
          aria-label="Scroll izquierda"
        >
          <FaChevronLeft className="text-text" />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {children}
        </div>
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background-light bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
          aria-label="Scroll derecha"
        >
          <FaChevronRight className="text-text" />
        </button>
      </div>
    </div>
  )
}



