import { useState, useEffect, useCallback } from 'react'

const FAVORITES_KEY = 'favoritesSongs'

/**
 * Hook for managing favorite songs with localStorage persistence
 */
export const useFavorites = () => {
  const [favorites, setFavorites] = useState(new Set())
  const [isHydrated, setIsHydrated] = useState(false)

  // Load favorites from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(FAVORITES_KEY)
      if (stored) {
        const favoriteIndices = JSON.parse(stored)
        setFavorites(new Set(favoriteIndices))
      }
    } catch (error) {
      console.warn('Failed to load favorites:', error)
    } finally {
      setIsHydrated(true)
    }
  }, [])

  // Persist favorites to localStorage
  useEffect(() => {
    if (!isHydrated || typeof window === 'undefined') return

    try {
      const favoriteArray = Array.from(favorites)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteArray))
    } catch (error) {
      console.warn('Failed to save favorites:', error)
    }
  }, [favorites, isHydrated])

  const toggleFavorite = useCallback((index) => {
    setFavorites((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }, [])

  const isFavorite = useCallback((index) => {
    return favorites.has(index)
  }, [favorites])

  return {
    favorites,
    isHydrated,
    toggleFavorite,
    isFavorite,
  }
}
