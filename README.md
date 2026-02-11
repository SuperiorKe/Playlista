# Mood Playlist

A simple, beautiful app that suggests curated playlists based on your mood. Pick how you're feeling and discover songs you can play on Spotify.

## Features

- **6 Moods** - Happy, Sad, Chill, Energetic, Romantic, Focus
- **12 Curated Playlists** with 60 real songs from popular artists
- **Spotify Integration** - Click any song to find it on Spotify
- **Mobile-First Design** - Responsive UI that works great on phones
- **Smooth Animations** - Staggered card entrances and hover effects

## Tech Stack

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type-safe code
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first styling

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── lib/
│   ├── types.ts          # TypeScript interfaces (Mood, Song, Playlist)
│   └── data.ts           # Curated mood and playlist data
├── components/
│   ├── MoodCard.tsx       # Mood selection card component
│   ├── SongCard.tsx       # Song row with Spotify link
│   └── PlaylistView.tsx   # Playlist display for selected mood
└── app/
    ├── globals.css        # Global styles and animations
    ├── layout.tsx         # Root layout with metadata
    └── page.tsx           # Main page with state management
```

## Deploy on Vercel

Import this repo on [Vercel](https://vercel.com/new) - zero configuration needed. Next.js is automatically detected and built.
