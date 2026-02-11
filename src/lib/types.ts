/**
 * Core types for the Mood Playlist app.
 *
 * Why separate types file?
 * - Single source of truth for data shapes
 * - Reusable across components without circular imports
 * - Makes it easy to extend later (e.g., add API responses)
 */

export type MoodId =
  | "happy"
  | "sad"
  | "chill"
  | "energetic"
  | "romantic"
  | "focus";

export interface Song {
  title: string;
  artist: string;
  /** Spotify search URL so users can find the song */
  spotifyUrl: string;
  /** Duration in "m:ss" format */
  duration: string;
}

export interface Playlist {
  name: string;
  description: string;
  songs: Song[];
}

export interface Mood {
  id: MoodId;
  label: string;
  emoji: string;
  /** Tailwind gradient classes for the mood card */
  gradient: string;
  /** Lighter version for backgrounds */
  bgGradient: string;
  description: string;
  playlists: Playlist[];
}
