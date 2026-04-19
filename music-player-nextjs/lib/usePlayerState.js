import { useState, useCallback, useEffect } from 'react'

const PLAYER_STATE_KEY = 'musicPlayerState'

const initialState = {
  currentSongIndex: 0,
  isPlaying: false,
  volume: 1,
  currentTime: 0,
  duration: 0,
}

/**
 * Hook for managing player state with localStorage persistence
 */
export const usePlayerState = () => {
  const [state, setState] = useState(initialState)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load state from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(PLAYER_STATE_KEY)
      if (stored) {
        const parsedState = JSON.parse(stored)
        setState((prev) => ({
          ...prev,
          currentSongIndex: parsedState.currentSongIndex || 0,
          volume: parsedState.volume || 1,
          currentTime: parsedState.currentTime || 0,
          isPlaying: parsedState.isPlaying || false,
        }))
      }
    } catch (error) {
      console.warn('Failed to restore player state:', error)
    } finally {
      setIsHydrated(true)
    }
  }, [])

  // Persist state to localStorage
  useEffect(() => {
    if (!isHydrated || typeof window === 'undefined') return

    try {
      const stateToSave = {
        currentSongIndex: state.currentSongIndex,
        volume: state.volume,
        currentTime: state.currentTime,
        isPlaying: state.isPlaying,
      }
      localStorage.setItem(PLAYER_STATE_KEY, JSON.stringify(stateToSave))
    } catch (error) {
      console.warn('Failed to save player state:', error)
    }
  }, [state, isHydrated])

  const setCurrentSongIndex = useCallback((index) => {
    setState((prev) => ({
      ...prev,
      currentSongIndex: index,
      currentTime: 0,
      isPlaying: true,
    }))
  }, [])

  const setIsPlaying = useCallback((playing) => {
    setState((prev) => ({ ...prev, isPlaying: playing }))
  }, [])

  const setVolume = useCallback((volume) => {
    setState((prev) => ({ ...prev, volume }))
  }, [])

  const setCurrentTime = useCallback((time) => {
    setState((prev) => ({ ...prev, currentTime: time }))
  }, [])

  const setDuration = useCallback((duration) => {
    setState((prev) => ({ ...prev, duration }))
  }, [])

  return {
    state,
    isHydrated,
    setCurrentSongIndex,
    setIsPlaying,
    setVolume,
    setCurrentTime,
    setDuration,
  }
}
