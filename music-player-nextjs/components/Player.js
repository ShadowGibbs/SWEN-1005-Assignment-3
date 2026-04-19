'use client'

import React, { useRef, useEffect, useState, useCallback } from 'react'
import { SONGS } from '@/lib/songs'
import { usePlayerState } from '@/lib/usePlayerState'
import { useFavorites } from '@/lib/useFavorites'
import styles from '@/app/styles/components/Player.module.css'

/**
 * Screen 2 - Player
 * Refactored from original app.js with React state management and persistence
 */
export const Player = ({ initialSongIndex = 0, onBackClick }) => {
  const audioRef = useRef(null)
  const coverWrapRef = useRef(null)
  const coverStartXRef = useRef(null)

  const { state, setCurrentSongIndex, setIsPlaying, setVolume, setCurrentTime, setDuration } =
    usePlayerState()
  const { toggleFavorite, isFavorite, isHydrated: favoritesHydrated } = useFavorites()

  const currentSong = SONGS[state.currentSongIndex]
  const isPlaying = state.isPlaying

  // Initialize with provided song index
  useEffect(() => {
    setCurrentSongIndex(initialSongIndex)
  }, [initialSongIndex])

  // Initialize audio src only when song changes (not when play state changes)
  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.src
    }
  }, [currentSong])

  // Auto-play when song index changes (for swipe/next/prev)
  useEffect(() => {
    if (audioRef.current && isPlaying) {
      // Small delay to ensure src is set before playing
      const timer = setTimeout(() => {
        audioRef.current?.play().catch(() => {})
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [state.currentSongIndex])

  // Sync audio playback state without touching the src
  useEffect(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.play().catch(() => {}) // Silently ignore AbortError
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  // Sync audio volume with state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume
    }
  }, [state.volume])

  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }, [setCurrentTime])

  const handleLoadedMetadata = useCallback(() => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
      // Restore the saved playback position
      audioRef.current.currentTime = state.currentTime
    }
  }, [setDuration, state.currentTime])

  const handleEnded = useCallback(() => {
    // Will be updated after nextSong is defined
  }, [])

  const handlePlayPause = useCallback(() => {
    setIsPlaying(!isPlaying)
  }, [isPlaying, setIsPlaying])

  // Helper function to format seconds to MM:SS
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const nextSong = useCallback(() => {
    let nextIndex = state.currentSongIndex + 1
    if (nextIndex >= SONGS.length) nextIndex = 0
    setCurrentSongIndex(nextIndex)
    setCurrentTime(0)
  }, [state.currentSongIndex, setCurrentSongIndex, setCurrentTime])

  // Update handleEnded to use nextSong
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.onended = nextSong
    }
  }, [nextSong])

  const prevSong = useCallback(() => {
    let prevIndex = state.currentSongIndex - 1
    if (prevIndex < 0) prevIndex = SONGS.length - 1
    setCurrentSongIndex(prevIndex)
    setCurrentTime(0)
  }, [state.currentSongIndex, setCurrentSongIndex, setCurrentTime])

  const handleProgressChange = useCallback(
    (e) => {
      const newTime = parseFloat(e.target.value)
      setCurrentTime(newTime)
      if (audioRef.current) {
        audioRef.current.currentTime = newTime
      }
    },
    [setCurrentTime]
  )

  const handleVolumeChange = useCallback(
    (e) => {
      setVolume(parseFloat(e.target.value))
    },
    [setVolume]
  )

  // Cover click for play/pause
  const handleCoverClick = useCallback(() => {
    handlePlayPause()
  }, [handlePlayPause])

  // Touch swipe for next/prev
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (e.touches[0]) {
        coverStartXRef.current = e.touches[0].clientX
      }
    }

    const handleTouchEnd = (e) => {
      if (coverStartXRef.current == null) return
      const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : null
      if (endX == null) return

      const dx = endX - coverStartXRef.current
      if (dx < -40) {
        nextSong()
      } else if (dx > 40) {
        prevSong()
      }
      coverStartXRef.current = null
    }

    const el = coverWrapRef.current
    if (el) {
      el.addEventListener('touchstart', handleTouchStart)
      el.addEventListener('touchend', handleTouchEnd)
      return () => {
        el.removeEventListener('touchstart', handleTouchStart)
        el.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [nextSong, prevSong])

  const handleBack = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    onBackClick()
  }

  if (!currentSong) {
    return <div className={styles.screen}>Loading...</div>
  }

  return (
    <div className={styles.screen}>
      <button id="back-btn" className={styles.backBtn} onClick={handleBack}>
        ◀ Back
      </button>

      <div className={styles.player}>
        <div
          id="cover-wrap"
          className={styles.coverWrap}
          ref={coverWrapRef}
          onClick={handleCoverClick}
        >
          <img id="cover-img" src={currentSong.cover} alt="Album cover" />
        </div>

        <div className={styles.songMeta}>
          <div id="player-title" className={styles.title}>
            {currentSong.title}
          </div>
          <div id="player-artist" className={styles.artist}>
            {currentSong.artist}
          </div>
        </div>

        <div className={styles.controls}>
          <label className={styles.rangeLabel}>
            Progress
            <input
              id="progress"
              type="range"
              min="0"
              max={state.duration || 0}
              value={state.currentTime}
              onChange={handleProgressChange}
            />
            <div className={styles.timestamp}>
              {formatTime(state.currentTime)} / {formatTime(state.duration)}
            </div>
          </label>

          <label className={styles.rangeLabel}>
            Volume
            <input
              id="volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={state.volume}
              onChange={handleVolumeChange}
            />
          </label>
        </div>

        <div className={styles.buttonRow}>
          <button
            onClick={() => toggleFavorite(state.currentSongIndex)}
            className={favoritesHydrated && isFavorite(state.currentSongIndex) ? styles.liked : ''}
          >
            {favoritesHydrated && isFavorite(state.currentSongIndex) ? '❤️ Liked' : '🤍 Like'}
          </button>
        </div>
      </div>

      <audio
        id="audio"
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />
    </div>
  )
}
