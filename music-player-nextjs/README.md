# Music Player - Next.js Conversion

Your Assignment 1 Music Player has been converted to Next.js with React components and persistent storage!

## ✅ What Was Done

- ✅ **All 50 songs and images** copied from Assignment 1
- ✅ **Same pink color scheme** maintained from original CSS
- ✅ **HTML/CSS/JS converted to React components** while keeping the original design
- ✅ **Component-Based Architecture** (PlaylistScreen & Player)
- ✅ **State Management** with localStorage persistence (usePlayerState & useFavorites)
- ✅ **Persistent Storage** automatically saves player state and favorites
- ✅ **Touch swipe support** maintained from original
- ✅ **10 songs per page** pagination with search

## 🚀 Quick Start

```bash
# 1. Navigate to project
cd music-player-nextjs

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev

# 4. Open browser
# http://localhost:3000
```

## 📁 Project Structure

```
music-player-nextjs/
├── app/
│   ├── page.js          (Main app - screen router)
│   ├── layout.js        (Root layout)
│   ├── globals.css      (Global styles)
│   └── styles/
│       ├── PlaylistScreen.module.css
│       └── Player.module.css
├── components/
│   ├── PlaylistScreen.js  (Screen 1 - Song list)
│   └── Player.js          (Screen 2 - Player)
├── lib/
│   ├── songs.js           (All 50 songs)
│   ├── usePlayerState.js  (State management with localStorage)
│   └── useFavorites.js    (Favorites with localStorage)
├── public/
│   ├── images/           (All 50 album covers)
│   └── songs/            (All 50 MP3 files)
└── package.json
```

## 🎯 Three React Features

### 1. **Component-Based Structure**
- `PlaylistScreen.js` - Reusable list component
- `Player.js` - Reusable player component
- Clean props-based communication between components

### 2. **State Management**
- `usePlayerState()` - Hook with localStorage persistence
  - Saves: currentSongIndex, volume, isPlaying
- `useFavorites()` - Hook for favorite songs
  - Auto-persists favorites to localStorage

### 3. **Persistent Storage**
- localStorage auto-saves player settings
- localStorage auto-saves favorite songs
- Auto-loads on app start
- Survives browser refresh and restart

## ✨ Features (Same as Original)

- 🔍 **Search** songs by title or artist
- 📄 **Pagination** - 10 songs per page with swipe support
- ▶️ **Player** with play/pause control
- ⏮️ **Previous/Next** navigation
- 🎵 **Touch swipe** on album art for next/prev
- ❤️ **Favorites** - Like songs (persisted)
- 🔊 **Volume control**
- 📊 **Progress bar** with seek capability
- 💾 **Auto-save** player state

## 📝 Original Files Used

- ✅ All 50 songs from `songs/`
- ✅ All album covers from `images/`
- ✅ Original color scheme and styling
- ✅ Original functionality and features

## 🎨 Design

Your original pink color scheme is preserved:
- Primary color: #f7b6c9
- Secondary color: #f295b8
- Background: Gradient (#fff6f9 to #fdeef5)

## 🔧 Development

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## ✅ Assignment Requirements Met

1. ✅ **Component-Based Structure** - PlaylistScreen & Player components
2. ✅ **State Management** - usePlayerState (complex) & useFavorites (simple)
3. ✅ **Persistent Storage** - localStorage for player settings & favorites

---

Enjoy your converted Music Player app! 🎵
