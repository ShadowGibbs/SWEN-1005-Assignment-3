// Mobile Music Player app.js
const PAGE_SIZE = 10
let songs = []
let filtered = []
let pageIndex = 0
let currentIndex = 0

// manually list each song entry so you can customize every field
songs = [
  { id: 1, title: "Koshaberi Biyori", artist: "FantasticYouth", cover: "images/cover1.jpeg", src: "songs/song1.mp3" },
  { id: 2, title: "Tracing That Dream", artist: "YOASOBI", cover: "images/cover2.jpeg", src: "songs/song2.mp3" },
  { id: 3, title: "Odoru Ponpokorin", artist: "Ado", cover: "images/cover3.jpeg", src: "songs/song3.mp3" },
  { id: 4, title: "Hikaru Nara", artist: "Goose House", cover: "images/cover4.jpeg", src: "songs/song4.mp3" },
  { id: 5, title: "Fukashigi no Carte", artist: "Asami Seto, Nao Touyama, Atsumi Tanezaki, Maaya Uchida, Yurika Kubo, Inori Minase", cover: "images/cover5.jpeg", src: "songs/song5.mp3" },
  { id: 6, title: "Fiction", artist: "Sumika", cover: "images/cover6.jpeg", src: "songs/song6.mp3" },
  { id: 7, title: "ANGEL & DEVIL", artist: "GRe4n BOYZ", cover: "images/cover7.jpeg", src: "songs/song7.mp3" },
  { id: 8, title: "Crying For Rain", artist: "Minami", cover: "images/cover8.jpeg", src: "songs/song8.mp3" },
  { id: 9, title: "Ao No Sumika", artist: "Tatsuya Kitani", cover: "images/cover9.jpeg", src: "songs/song9.mp3" },
  { id: 10, title: "I", artist: "BUMP OF CHICKEN", cover: "images/cover10.jpeg", src: "songs/song10.mp3" },
  { id: 11, title: "Hikari Are", artist: "BURNOUT SYNDROMES", cover: "images/cover11.jpeg", src: "songs/song11.mp3" },
  { id: 12, title: "Souvenir", artist: "BUMP OF CHICKEN", cover: "images/cover12.jpeg", src: "songs/song12.mp3" },
  { id: 13, title: "Underdog", artist: "EVE", cover: "images/cover13.jpeg", src: "songs/song13.mp3" },
  { id: 14, title: "Polaris", artist: "BLUE ENCOUNT", cover: "images/cover14.jpeg", src: "songs/song14.mp3" },
  { id: 15, title: "Mixed Nuts", artist: "Official HIGE Dandism", cover: "images/cover15.jpeg", src: "songs/song15.mp3" },
  { id: 16, title: "Yuusha", artist: "YOASOBI", cover: "images/cover16.jpeg", src: "songs/song16.mp3" },
  { id: 17, title: "Idol", artist: "YOASOBI", cover: "images/cover17.jpeg", src: "songs/song17.mp3" },
  { id: 18, title: "Monster", artist: "YOASOBI", cover: "images/cover18.jpeg", src: "songs/song18.mp3" },
  { id: 19, title: "Manazashi wa Hikari", artist: "Tatsuya Kitani", cover: "images/cover19.jpeg", src: "songs/song19.mp3" },
  { id: 20, title: "Tabun", artist: "YOASOBI", cover: "images/cover20.jpeg", src: "songs/song20.mp3" },
  { id: 21, title: "Silhouette", artist: "KANA-BOON", cover: "images/cover21.jpeg", src: "songs/song21.mp3" },
  { id: 22, title: "The 1", artist: "Muque", cover: "images/cover22.jpeg", src: "songs/song22.mp3" },
  { id: 23, title: "ReawakeR", artist: "LiSA, Felix of Stray Kids", cover: "images/cover23.jpeg", src: "songs/song23.mp3" },
  { id: 24, title: "Gamushara", artist: "Miyuna", cover: "images/cover24.jpeg", src: "songs/song24.mp3" },
  { id: 25, title: "The Peak", artist: "SEKAI NO OWARI", cover: "images/cover25.jpeg", src: "songs/song25.mp3" },
  { id: 26, title: "Primary Colors", artist: "PELICAN FANCLUB", cover: "images/cover26.jpeg", src: "songs/song26.mp3" },
  { id: 27, title: "On The Way", artist: "AiNA THE END", cover: "images/cover27.jpeg", src: "songs/song27.mp3" },
  { id: 28, title: "Bokurano", artist: "EVE", cover: "images/cover28.jpeg", src: "songs/song28.mp3" },
  { id: 29, title: "Black Rover", artist: "Viceblanka", cover: "images/cover29.jpeg", src: "songs/song29.mp3" },
  { id: 30, title: "KICKBACK", artist: "Kenshi Yonezu", cover: "images/cover30.jpeg", src: "songs/song30.mp3" },
  { id: 31, title: "HUGs", artist: "Paledusk", cover: "images/cover31.jpeg", src: "songs/song31.mp3" },
  { id: 32, title: "AIZO", artist: "King Gnu", cover: "images/cover32.jpeg", src: "songs/song32.mp3" },
  { id: 33, title: "Kyouran Hey Kids!!", artist: "THE ORAL CIGARETTES", cover: "images/cover33.jpeg", src: "songs/song33.mp3" },
  { id: 34, title: "Just Awake", artist: "Fear, and Loathing in Las Vegas", cover: "images/cover34.jpeg", src: "songs/song34.mp3" },
  { id: 35, title: "chAngE", artist: "miwa", cover: "images/cover35.jpeg", src: "songs/song35.mp3" },
  { id: 36, title: "chase", artist: "batta", cover: "images/cover36.jpeg", src: "songs/song36.mp3" },
  { id: 37, title: "Good Morning World", artist: "BURNOUT SYNDROMES", cover: "images/cover37.jpeg", src: "songs/song37.mp3" },
  { id: 38, title: "Haruka Mirai", artist: "Kankaku Piero", cover: "images/cover38.jpeg", src: "songs/song38.mp3" },
  { id: 39, title: "SPECIALZ", artist: "King Gnu", cover: "images/cover39.jpeg", src: "songs/song39.mp3" },
  { id: 40, title: "Racing Into The Night", artist: "YOASOBI", cover: "images/cover40.jpeg", src: "songs/song40.mp3" },
  { id: 41, title: "Crossing Field", artist: "LiSA", cover: "images/cover41.jpeg", src: "songs/song41.mp3" },
  { id: 42, title: "RESISTER", artist: "ASCA", cover: "images/cover42.jpeg", src: "songs/song42.mp3" },
  { id: 43, title: "Brave Shine", artist: "Aimer", cover: "images/cover43.jpeg", src: "songs/song43.mp3" },
  { id: 44, title: "Snow Drop", artist: "Cotton Candy", cover: "images/cover44.jpeg", src: "songs/song44.mp3" },
  { id: 45, title: "Growing Up", artist: "Machico", cover: "images/cover45.jpeg", src: "songs/song45.mp3" },
  { id: 46, title: "Minor Piece", artist: "ZAQ", cover: "images/cover46.jpeg", src: "songs/song46.mp3" },
  { id: 47, title: "Anytime Anywhere", artist: "milet", cover: "images/cover47.jpeg", src: "songs/song47.mp3" },
  { id: 48, title: "Ignite", artist: "Eir Aoi", cover: "images/cover48.jpeg", src: "songs/song48.mp3" },
  { id: 49, title: "Sky and Blue", artist: "GIRLFRIEND", cover: "images/cover49.jpeg", src: "songs/song49.mp3" },
  { id: 50, title: "Grow Slowly", artist: "Yuka Iguchi", cover: "images/cover50.jpeg", src: "songs/song50.mp3" }
];


// UI elements
const searchEl = document.getElementById('search')
const listEl = document.getElementById('song-list')
const pageIndicator = document.getElementById('page-indicator')
const screenList = document.getElementById('screen-list')
const screenPlayer = document.getElementById('screen-player')
const audio = document.getElementById('audio')
const coverImg = document.getElementById('cover-img')
const coverWrap = document.getElementById('cover-wrap')
const playerTitle = document.getElementById('player-title')
const playerArtist = document.getElementById('player-artist')
const progress = document.getElementById('progress')
const volume = document.getElementById('volume')
const backBtn = document.getElementById('back-btn')

function renderList() {
  listEl.innerHTML = ''
  const start = pageIndex * PAGE_SIZE
  const page = filtered.slice(start, start + PAGE_SIZE)
  for (let i = 0; i < page.length; i++) {
    const s = page[i]
    const li = document.createElement('li')
    li.className = 'song-item'
    li.tabIndex = 0
    li.dataset.index = start + i
    li.innerHTML = `
      <div class="song-thumb"><img src="${s.cover}" alt="cover" style="width:100%;height:100%;object-fit:cover;border-radius:6px"></div>
      <div class="song-info">
        <div class="song-title">${s.title}</div>
        <div class="song-artist">${s.artist}</div>
      </div>`
    li.addEventListener('click', () => {
      openPlayer(start + i)
    })
    listEl.appendChild(li)
  }
  pageIndicator.textContent = `Page ${pageIndex + 1} / ${Math.ceil(Math.max(1, filtered.length) / PAGE_SIZE)}`
}

function applySearch() {
  const q = searchEl.value.trim().toLowerCase()
  if (!q) filtered = songs.slice()
  else filtered = songs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q))
  pageIndex = 0
  renderList()
}

// Paging by swipe on list
let touchStartY = null
listEl.addEventListener('touchstart', e => { if (e.touches[0]) touchStartY = e.touches[0].clientY })
listEl.addEventListener('touchend', e => {
  if (touchStartY == null) return
  const endY = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientY : null
  if (endY == null) return
  const dy = endY - touchStartY
  if (dy > 30) { // swipe down -> previous 10
    if (pageIndex > 0) pageIndex--
  } else if (dy < -30) { // swipe up -> next 10
    if ((pageIndex + 1) * PAGE_SIZE < filtered.length) pageIndex++
  }
  renderList()
  touchStartY = null
})

// Player
function openPlayer(globalIndex) {
  currentIndex = globalIndex
  const s = filtered[currentIndex]
  if (!s) return
  coverImg.src = s.cover
  playerTitle.textContent = s.title
  playerArtist.textContent = s.artist
  audio.src = s.src
  audio.play()
  showScreen('player')
}

function showScreen(name) {
  if (name === 'player') {
    screenList.classList.remove('active')
    screenPlayer.classList.add('active')
  } else {
    screenPlayer.classList.remove('active')
    screenList.classList.add('active')
  }
}

// cover click play/pause
coverWrap.addEventListener('click', () => {
  if (audio.paused) audio.play(); else audio.pause()
})

// progress and time update
audio.addEventListener('loadedmetadata', () => {
  progress.max = Math.floor(audio.duration || 0)
})
audio.addEventListener('timeupdate', () => {
  progress.value = Math.floor(audio.currentTime)
})
progress.addEventListener('input', () => {
  audio.currentTime = progress.value
})

// volume
volume.addEventListener('input', () => { audio.volume = volume.value })

// back button
backBtn.addEventListener('click', () => {
  audio.pause()
  showScreen('list')
})

// swipe left/right on cover for next/prev
let coverStartX = null
coverWrap.addEventListener('touchstart', e => { if (e.touches[0]) coverStartX = e.touches[0].clientX })
coverWrap.addEventListener('touchend', e => {
  if (coverStartX == null) return
  const endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : null
  if (endX == null) return
  const dx = endX - coverStartX
  if (dx < -40) { // swipe left -> next
    nextSong()
  } else if (dx > 40) { // swipe right -> prev
    prevSong()
  }
  coverStartX = null
})

function nextSong() {
  if (currentIndex < filtered.length - 1) currentIndex++
  else currentIndex = 0
  loadAndPlayCurrent()
}
function prevSong() {
  if (currentIndex > 0) currentIndex--
  else currentIndex = filtered.length - 1
  loadAndPlayCurrent()
}
function loadAndPlayCurrent() {
  const s = filtered[currentIndex]
  if (!s) return
  coverImg.src = s.cover
  playerTitle.textContent = s.title
  playerArtist.textContent = s.artist
  audio.src = s.src
  audio.play()
}

// keyboard accessibility for list: Enter to open
listEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const li = document.activeElement
    if (li && li.dataset && li.dataset.index) openPlayer(Number(li.dataset.index))
  }
})

// init
filtered = songs.slice()
renderList()
searchEl.addEventListener('input', applySearch)

// small helpful touch: tap top title to scroll to top of list
document.querySelector('.topbar').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))

// ensure volume default
audio.volume = 1
