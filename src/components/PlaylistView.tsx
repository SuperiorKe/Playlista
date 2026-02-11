"use client";

import { Mood } from "@/lib/types";
import SongCard from "./SongCard";

interface PlaylistViewProps {
  mood: Mood;
  onBack: () => void;
}

/**
 * PlaylistView - Shows playlists and songs for a selected mood.
 *
 * Architecture notes:
 * - This component receives the full Mood object and renders its playlists
 * - The "back" button uses a callback to return to mood selection
 * - In a real app, this could be a separate route (e.g., /mood/[id])
 *   but for simplicity we use client-side state to toggle views
 */
export default function PlaylistView({ mood, onBack }: PlaylistViewProps) {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="group mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 
            transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          <svg
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to moods
        </button>

        <div className="flex items-center gap-4">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${mood.gradient} text-3xl shadow-lg`}
          >
            {mood.emoji}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {mood.label} Mood
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              {mood.description}
            </p>
          </div>
        </div>
      </div>

      {/* Playlists */}
      <div className="space-y-10">
        {mood.playlists.map((playlist) => (
          <div key={playlist.name}>
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {playlist.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {playlist.description}
              </p>
            </div>

            <div className="space-y-2">
              {playlist.songs.map((song, songIndex) => (
                <SongCard
                  key={song.title}
                  song={song}
                  index={songIndex}
                  accentColor={mood.gradient}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Shuffle suggestion */}
      <div className="mt-10 rounded-2xl border border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Click any song to find it on Spotify.
        </p>
        <button
          onClick={onBack}
          className={`mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${mood.gradient} 
            px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all 
            hover:shadow-lg hover:scale-105 active:scale-100`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
            />
          </svg>
          Try another mood
        </button>
      </div>
    </div>
  );
}
