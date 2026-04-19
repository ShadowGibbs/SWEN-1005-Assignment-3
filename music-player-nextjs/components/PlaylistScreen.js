'use client'

import React, { useState, useMemo, useRef, useEffect } from 'react'
import { SONGS } from '@/lib/songs'
import styles from '@/app/styles/components/PlaylistScreen.module.css'

const PAGE_SIZE = 10

/**
 * Screen 1 - Playlist with search and pagination
 * Converted from original app.js with touch swipe support
 */
export const PlaylistScreen = ({ onSongSelect }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [pageIndex, setPageIndex] = useState(0)
  const listRef = useRef(null)
  const touchStartYRef = useRef(null)

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) {
      return SONGS
    }
    const query = searchQuery.toLowerCase()
    return SONGS.filter(
      song =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const start = pageIndex * PAGE_SIZE
  const currentPageSongs = filtered.slice(start, start + PAGE_SIZE)

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
    setPageIndex(0)
  }

  // Touch swipe for pagination
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (e.touches[0]) {
        touchStartYRef.current = e.touches[0].clientY
      }
    }

    const handleTouchEnd = (e) => {
      if (touchStartYRef.current == null) return
      const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : null
      if (endY == null) return

      const dy = endY - touchStartYRef.current
      if (dy > 30 && pageIndex > 0) {
        setPageIndex(pageIndex - 1)
      } else if (dy < -30 && (pageIndex + 1) * PAGE_SIZE < filtered.length) {
        setPageIndex(pageIndex + 1)
      }
      touchStartYRef.current = null
    }

    const el = listRef.current
    if (el) {
      el.addEventListener('touchstart', handleTouchStart)
      el.addEventListener('touchend', handleTouchEnd)
      return () => {
        el.removeEventListener('touchstart', handleTouchStart)
        el.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [pageIndex, filtered.length])

  return (
    <div className={styles.screen}>
      <header className={styles.topbar}>
        <a href="#" className={styles.logoLink}>
          <img src="/images/logo.png" alt="Logo" className={styles.logoImg} />
        </a>
      </header>

      <div className={styles.searchWrap}>
        <input
          id="search"
          placeholder="Search songs or artists"
          value={searchQuery}
          onChange={handleSearch}
          className={styles.search}
        />
      </div>

      <ul id="song-list" className={styles.songList} ref={listRef} role="list">
        {currentPageSongs.map((song, idx) => (
          <li
            key={song.id}
            className={styles.songItem}
            onClick={() => onSongSelect(start + idx)}
          >
            <div className={styles.songThumb}>
              <img
                src={song.cover}
                alt="cover"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
            </div>
            <div className={styles.songInfo}>
              <div className={styles.songTitle}>{song.title}</div>
              <div className={styles.songArtist}>{song.artist}</div>
            </div>
          </li>
        ))}
      </ul>

      <div id="page-indicator" className={styles.pageIndicator}>
        Page {pageIndex + 1} / {Math.ceil(Math.max(1, filtered.length) / PAGE_SIZE)}
      </div>
    </div>
  )
}
