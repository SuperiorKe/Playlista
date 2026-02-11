"use client";

import { Mood } from "@/lib/types";

interface MoodCardProps {
  mood: Mood;
  onSelect: (mood: Mood) => void;
  /** Index used for staggered animation delay */
  index: number;
}

/**
 * MoodCard - A clickable card representing a mood.
 *
 * Design decisions:
 * - Uses CSS gradients for visual identity (each mood has unique colors)
 * - Hover/active states for clear interactivity feedback
 * - Staggered animation using index prop for a polished entrance effect
 * - The emoji acts as the primary visual anchor (instantly recognizable)
 */
export default function MoodCard({ mood, onSelect, index }: MoodCardProps) {
  return (
    <button
      onClick={() => onSelect(mood)}
      className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300
        hover:scale-105 hover:shadow-2xl active:scale-100
        animate-fade-in-up"
      style={{
        // Stagger the animation: each card appears slightly after the previous
        animationDelay: `${index * 100}ms`,
        animationFillMode: "both",
      }}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-90 
          transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Subtle shine effect on hover */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 
          translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-3">
        <span className="text-4xl">{mood.emoji}</span>
        <div>
          <h3 className="text-xl font-bold text-white">{mood.label}</h3>
          <p className="mt-1 text-sm text-white/80">{mood.description}</p>
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs font-medium text-white/70">
          <span>{mood.playlists.length} playlists</span>
          <span>·</span>
          <span>
            {mood.playlists.reduce((acc, p) => acc + p.songs.length, 0)} songs
          </span>
        </div>
      </div>
    </button>
  );
}
