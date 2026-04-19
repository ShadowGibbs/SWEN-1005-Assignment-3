'use client'

import { useState } from 'react'
import { PlaylistScreen } from '@/components/PlaylistScreen'
import { Player } from '@/components/Player'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('playlist')
  const [selectedSongIndex, setSelectedSongIndex] = useState(0)

  const handleOpenPlayer = (index) => {
    setSelectedSongIndex(index)
    setCurrentScreen('player')
  }

  const handleBackToPlaylist = () => {
    setCurrentScreen('playlist')
  }

  return (
    <>
      {currentScreen === 'playlist' ? (
        <PlaylistScreen onSongSelect={handleOpenPlayer} />
      ) : (
        <Player
          initialSongIndex={selectedSongIndex}
          onBackClick={handleBackToPlaylist}
        />
      )}
    </>
  )
}
