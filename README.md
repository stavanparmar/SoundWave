# 🎵 SoundWave

A free, open-source music player built with React, TypeScript & Node.js. Streams millions of CC-licensed tracks from Internet Archive — no sign-up, no API key, no limits.

---

## ✨ Features

- 🔍 **Search** — Search songs, artists, and albums instantly
- 🎧 **Full Player** — Play, Pause, Next, Previous, Seek
- 🔀 **Shuffle & Repeat** — Shuffle queue, repeat one or all
- 🔉 **Volume Control** — Slider + mute toggle
- 📋 **Queue** — Add/remove tracks, view and reorder queue
- ❤️ **Favorites** — Like tracks, view all saved songs
- 📁 **Playlists** — Create, delete, and manage custom playlists
- 🎸 **Genre Browsing** — 18 genres: Pop, Rock, Jazz, Electronic, and more
- 🔥 **Trending & New Releases** — Auto-loaded on home page
- 🕐 **Recently Played** — Tracks history shown in sidebar
- 💾 **Persistent State** — Favorites, playlists & volume saved in localStorage
- 🌙 **Dark Theme** — Spotify-inspired dark UI

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS |
| State | Zustand (with persistence) |
| Audio Engine | Howler.js |
| Backend | Node.js, Express, TypeScript |
| Music Source | Internet Archive (archive.org) |
| HTTP Client | Axios |
| Caching | node-cache (2-hour TTL) |
| Icons | Lucide React |
| Notifications | React Toastify |

---

## 📁 Project Structure

```
SoundWave/
├── backend/
│   └── src/
│       ├── index.ts              # Express server (port 3001)
│       ├── routes/
│       │   └── music.ts          # API routes
│       └── services/
│           └── archive.ts        # Internet Archive integration
├── frontend/
│   └── src/
│       ├── App.tsx
│       ├── hooks/
│       │   └── useAudio.ts       # Howler.js audio engine
│       ├── store/
│       │   └── playerStore.ts    # Zustand global state
│       ├── components/
│       │   ├── Player/           # Controls, ProgressBar, Volume, NowPlaying
│       │   ├── Track/            # TrackCard component
│       │   ├── Queue/            # Queue side panel
│       │   └── Layout/           # Sidebar + MainContent
│       ├── pages/
│       │   ├── HomePage.tsx
│       │   ├── SearchPage.tsx
│       │   ├── FavoritesPage.tsx
│       │   ├── PlaylistPage.tsx
│       │   └── GenrePage.tsx
│       └── services/
│           └── musicApi.ts       # Frontend API client
├── package.json                  # npm workspaces root
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v8 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/SoundWave.git
cd SoundWave

# Install all dependencies (frontend + backend)
npm install
```

### Running in Development

**Start both servers with one command:**

```bash
npm run dev
```

Or start them individually:

```bash
# Terminal 1 — Backend (port 3001)
cd backend
npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

### Building for Production

```bash
npm run build
```

---

## 🎵 Music Source

SoundWave uses the **[Internet Archive](https://archive.org)** as its music source — specifically the `netlabels` collection which contains thousands of albums released under Creative Commons licenses.

- ✅ No API key required
- ✅ No sign-up needed
- ✅ Free for personal use
- ✅ All tracks are CC-licensed

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/music/trending` | Top trending tracks |
| GET | `/api/music/new` | Newest releases |
| GET | `/api/music/search?q=query` | Search tracks |
| GET | `/api/music/genre/:genre` | Tracks by genre |
| GET | `/api/music/radio` | Radio/discovery mix |
| GET | `/api/music/genres` | List all genres |
| GET | `/health` | Server health check |

---

## ⌨️ Keyboard Shortcuts *(planned)*

| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `→` | Next track |
| `←` | Previous track |
| `S` | Toggle Shuffle |
| `R` | Cycle Repeat |

---

## 📸 Screenshots

> Home Page · Search · Player Controls · Queue Panel · Favorites · Playlists

*(Add screenshots here)*

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

Music content is sourced from [Internet Archive](https://archive.org) under respective Creative Commons licenses. Please respect each track's individual license when using or redistributing.

---

## 🙏 Acknowledgements

- [Internet Archive](https://archive.org) — for hosting millions of free CC-licensed tracks
- [Howler.js](https://howlerjs.com/) — for the powerful audio engine
- [Lucide Icons](https://lucide.dev/) — for the beautiful icon set
- [Tailwind CSS](https://tailwindcss.com/) — for the utility-first styling
