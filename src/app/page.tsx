"use client";

import { useState } from "react";
import { Mood } from "@/lib/types";
import { moods } from "@/lib/data";
import MoodCard from "@/components/MoodCard";
import PlaylistView from "@/components/PlaylistView";

/**
 * Home Page - The main entry point for the Mood Playlist app.
 *
 * State management approach:
 * - Simple useState for selectedMood (no need for Context/Redux for this scope)
 * - When selectedMood is null → show mood selection grid
 * - When selectedMood is set → show playlist view
 *
 * Why not use routes?
 * For a single-page app this simple, client-side state is cleaner than
 * setting up dynamic routes. If you needed shareable URLs (e.g., /mood/happy),
 * you'd switch to Next.js dynamic routes with useParams.
 */
export default function Home() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background blobs - adds visual depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-pulse-slow absolute -top-40 -right-40 h-80 w-80 rounded-full bg-purple-200 opacity-30 blur-3xl dark:bg-purple-900" />
        <div className="animate-pulse-slow absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-200 opacity-30 blur-3xl dark:bg-blue-900" />
        <div className="animate-pulse-slow absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200 opacity-20 blur-3xl dark:bg-pink-900" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* App header */}
        <header className="mb-12 text-center animate-fade-in">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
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
                d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
              />
            </svg>
            Mood Playlist
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-gray-100">
            How are you feeling{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              right now?
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
            Pick your mood and we&apos;ll suggest the perfect playlist for you.
            Curated with real songs you can play on Spotify.
          </p>
        </header>

        {/* Conditional rendering based on state */}
        {selectedMood ? (
          <PlaylistView
            mood={selectedMood}
            onBack={() => setSelectedMood(null)}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moods.map((mood, index) => (
              <MoodCard
                key={mood.id}
                mood={mood}
                onSelect={setSelectedMood}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-gray-400 dark:text-gray-600">
          <p>
            Built with Next.js, TypeScript & Tailwind CSS. Songs link to
            Spotify.
          </p>
        </footer>
      </div>
    </div>
  );
}
