import { Mood } from "./types";

/**
 * Curated mood data with real songs.
 *
 * Each mood has 2 playlists with 5 songs each.
 * Spotify URLs use search queries so they work without API keys.
 *
 * Architecture decision: Static data instead of an API.
 * Why? For an MVP, this keeps the app simple with zero external dependencies.
 * When you're ready to scale, you'd swap this for a Spotify API integration.
 */

function spotifySearch(query: string): string {
  return `https://open.spotify.com/search/${encodeURIComponent(query)}`;
}

export const moods: Mood[] = [
  {
    id: "happy",
    label: "Happy",
    emoji: "😊",
    gradient: "from-amber-400 to-orange-500",
    bgGradient: "from-amber-50 to-orange-50",
    description: "Feeling great? Keep the good vibes rolling!",
    playlists: [
      {
        name: "Pure Sunshine",
        description: "Upbeat anthems to brighten your day",
        songs: [
          {
            title: "Happy",
            artist: "Pharrell Williams",
            spotifyUrl: spotifySearch("Happy Pharrell Williams"),
            duration: "3:53",
          },
          {
            title: "Walking on Sunshine",
            artist: "Katrina and The Waves",
            spotifyUrl: spotifySearch("Walking on Sunshine Katrina"),
            duration: "3:58",
          },
          {
            title: "Good as Hell",
            artist: "Lizzo",
            spotifyUrl: spotifySearch("Good as Hell Lizzo"),
            duration: "2:39",
          },
          {
            title: "Levitating",
            artist: "Dua Lipa",
            spotifyUrl: spotifySearch("Levitating Dua Lipa"),
            duration: "3:23",
          },
          {
            title: "Uptown Funk",
            artist: "Bruno Mars",
            spotifyUrl: spotifySearch("Uptown Funk Bruno Mars"),
            duration: "4:30",
          },
        ],
      },
      {
        name: "Feel-Good Classics",
        description: "Timeless tracks that never fail to make you smile",
        songs: [
          {
            title: "Don't Stop Me Now",
            artist: "Queen",
            spotifyUrl: spotifySearch("Don't Stop Me Now Queen"),
            duration: "3:29",
          },
          {
            title: "September",
            artist: "Earth, Wind & Fire",
            spotifyUrl: spotifySearch("September Earth Wind Fire"),
            duration: "3:35",
          },
          {
            title: "I Gotta Feeling",
            artist: "The Black Eyed Peas",
            spotifyUrl: spotifySearch("I Gotta Feeling Black Eyed Peas"),
            duration: "4:49",
          },
          {
            title: "Shake It Off",
            artist: "Taylor Swift",
            spotifyUrl: spotifySearch("Shake It Off Taylor Swift"),
            duration: "3:39",
          },
          {
            title: "Can't Stop the Feeling",
            artist: "Justin Timberlake",
            spotifyUrl: spotifySearch("Can't Stop the Feeling Justin Timberlake"),
            duration: "3:56",
          },
        ],
      },
    ],
  },
  {
    id: "sad",
    label: "Sad",
    emoji: "😢",
    gradient: "from-blue-400 to-indigo-600",
    bgGradient: "from-blue-50 to-indigo-50",
    description: "It's okay to feel. Let the music understand you.",
    playlists: [
      {
        name: "Rainy Day Reflections",
        description: "Gentle songs for when you need to feel it all",
        songs: [
          {
            title: "Someone Like You",
            artist: "Adele",
            spotifyUrl: spotifySearch("Someone Like You Adele"),
            duration: "4:45",
          },
          {
            title: "Hurt",
            artist: "Johnny Cash",
            spotifyUrl: spotifySearch("Hurt Johnny Cash"),
            duration: "3:38",
          },
          {
            title: "The Night We Met",
            artist: "Lord Huron",
            spotifyUrl: spotifySearch("The Night We Met Lord Huron"),
            duration: "3:28",
          },
          {
            title: "Skinny Love",
            artist: "Bon Iver",
            spotifyUrl: spotifySearch("Skinny Love Bon Iver"),
            duration: "3:58",
          },
          {
            title: "Tears in Heaven",
            artist: "Eric Clapton",
            spotifyUrl: spotifySearch("Tears in Heaven Eric Clapton"),
            duration: "4:33",
          },
        ],
      },
      {
        name: "Melancholy & Hope",
        description: "Sad but beautiful — songs that heal",
        songs: [
          {
            title: "Fix You",
            artist: "Coldplay",
            spotifyUrl: spotifySearch("Fix You Coldplay"),
            duration: "4:55",
          },
          {
            title: "Everybody Hurts",
            artist: "R.E.M.",
            spotifyUrl: spotifySearch("Everybody Hurts REM"),
            duration: "5:20",
          },
          {
            title: "When the Party's Over",
            artist: "Billie Eilish",
            spotifyUrl: spotifySearch("When the Party's Over Billie Eilish"),
            duration: "3:16",
          },
          {
            title: "Hallelujah",
            artist: "Jeff Buckley",
            spotifyUrl: spotifySearch("Hallelujah Jeff Buckley"),
            duration: "6:53",
          },
          {
            title: "Mad World",
            artist: "Gary Jules",
            spotifyUrl: spotifySearch("Mad World Gary Jules"),
            duration: "3:07",
          },
        ],
      },
    ],
  },
  {
    id: "chill",
    label: "Chill",
    emoji: "😌",
    gradient: "from-teal-400 to-cyan-500",
    bgGradient: "from-teal-50 to-cyan-50",
    description: "Kick back and let the mellow tunes wash over you.",
    playlists: [
      {
        name: "Lo-Fi Vibes",
        description: "Smooth beats for easy listening",
        songs: [
          {
            title: "Banana Pancakes",
            artist: "Jack Johnson",
            spotifyUrl: spotifySearch("Banana Pancakes Jack Johnson"),
            duration: "3:12",
          },
          {
            title: "Electric Feel",
            artist: "MGMT",
            spotifyUrl: spotifySearch("Electric Feel MGMT"),
            duration: "3:49",
          },
          {
            title: "Redbone",
            artist: "Childish Gambino",
            spotifyUrl: spotifySearch("Redbone Childish Gambino"),
            duration: "5:26",
          },
          {
            title: "Pink + White",
            artist: "Frank Ocean",
            spotifyUrl: spotifySearch("Pink White Frank Ocean"),
            duration: "3:04",
          },
          {
            title: "Put Your Records On",
            artist: "Corinne Bailey Rae",
            spotifyUrl: spotifySearch("Put Your Records On Corinne Bailey Rae"),
            duration: "3:35",
          },
        ],
      },
      {
        name: "Sunset Sessions",
        description: "Warm, mellow tracks for golden hour",
        songs: [
          {
            title: "Fleetwood Mac Dreams",
            artist: "Fleetwood Mac",
            spotifyUrl: spotifySearch("Dreams Fleetwood Mac"),
            duration: "4:14",
          },
          {
            title: "Thinkin Bout You",
            artist: "Frank Ocean",
            spotifyUrl: spotifySearch("Thinkin Bout You Frank Ocean"),
            duration: "3:20",
          },
          {
            title: "Lovely Day",
            artist: "Bill Withers",
            spotifyUrl: spotifySearch("Lovely Day Bill Withers"),
            duration: "4:15",
          },
          {
            title: "No Surprises",
            artist: "Radiohead",
            spotifyUrl: spotifySearch("No Surprises Radiohead"),
            duration: "3:48",
          },
          {
            title: "The Less I Know the Better",
            artist: "Tame Impala",
            spotifyUrl: spotifySearch("The Less I Know the Better Tame Impala"),
            duration: "3:36",
          },
        ],
      },
    ],
  },
  {
    id: "energetic",
    label: "Energetic",
    emoji: "⚡",
    gradient: "from-red-500 to-pink-500",
    bgGradient: "from-red-50 to-pink-50",
    description: "Time to turn it up! Maximum energy mode.",
    playlists: [
      {
        name: "Adrenaline Rush",
        description: "High-octane bangers for peak energy",
        songs: [
          {
            title: "Lose Yourself",
            artist: "Eminem",
            spotifyUrl: spotifySearch("Lose Yourself Eminem"),
            duration: "5:26",
          },
          {
            title: "Stronger",
            artist: "Kanye West",
            spotifyUrl: spotifySearch("Stronger Kanye West"),
            duration: "5:11",
          },
          {
            title: "Can't Hold Us",
            artist: "Macklemore & Ryan Lewis",
            spotifyUrl: spotifySearch("Can't Hold Us Macklemore"),
            duration: "4:18",
          },
          {
            title: "Till I Collapse",
            artist: "Eminem ft. Nate Dogg",
            spotifyUrl: spotifySearch("Till I Collapse Eminem"),
            duration: "4:57",
          },
          {
            title: "HUMBLE.",
            artist: "Kendrick Lamar",
            spotifyUrl: spotifySearch("HUMBLE Kendrick Lamar"),
            duration: "2:57",
          },
        ],
      },
      {
        name: "Workout Beast Mode",
        description: "Push through limits with these tracks",
        songs: [
          {
            title: "Eye of the Tiger",
            artist: "Survivor",
            spotifyUrl: spotifySearch("Eye of the Tiger Survivor"),
            duration: "4:04",
          },
          {
            title: "Power",
            artist: "Kanye West",
            spotifyUrl: spotifySearch("Power Kanye West"),
            duration: "4:52",
          },
          {
            title: "Titanium",
            artist: "David Guetta ft. Sia",
            spotifyUrl: spotifySearch("Titanium David Guetta Sia"),
            duration: "4:05",
          },
          {
            title: "Run This Town",
            artist: "JAY-Z ft. Rihanna & Kanye",
            spotifyUrl: spotifySearch("Run This Town Jay Z Rihanna"),
            duration: "4:27",
          },
          {
            title: "Sicko Mode",
            artist: "Travis Scott",
            spotifyUrl: spotifySearch("Sicko Mode Travis Scott"),
            duration: "5:12",
          },
        ],
      },
    ],
  },
  {
    id: "romantic",
    label: "Romantic",
    emoji: "💕",
    gradient: "from-rose-400 to-fuchsia-500",
    bgGradient: "from-rose-50 to-fuchsia-50",
    description: "Love is in the air. Set the mood right.",
    playlists: [
      {
        name: "Late Night Love",
        description: "Smooth R&B and soulful ballads",
        songs: [
          {
            title: "At Last",
            artist: "Etta James",
            spotifyUrl: spotifySearch("At Last Etta James"),
            duration: "3:02",
          },
          {
            title: "Thinking Out Loud",
            artist: "Ed Sheeran",
            spotifyUrl: spotifySearch("Thinking Out Loud Ed Sheeran"),
            duration: "4:41",
          },
          {
            title: "Adorn",
            artist: "Miguel",
            spotifyUrl: spotifySearch("Adorn Miguel"),
            duration: "3:13",
          },
          {
            title: "Best Part",
            artist: "Daniel Caesar ft. H.E.R.",
            spotifyUrl: spotifySearch("Best Part Daniel Caesar HER"),
            duration: "3:29",
          },
          {
            title: "Drunk in Love",
            artist: "Beyoncé ft. JAY-Z",
            spotifyUrl: spotifySearch("Drunk in Love Beyonce Jay Z"),
            duration: "5:23",
          },
        ],
      },
      {
        name: "Classic Romance",
        description: "Timeless love songs that never get old",
        songs: [
          {
            title: "Let's Stay Together",
            artist: "Al Green",
            spotifyUrl: spotifySearch("Let's Stay Together Al Green"),
            duration: "3:18",
          },
          {
            title: "Wonderful Tonight",
            artist: "Eric Clapton",
            spotifyUrl: spotifySearch("Wonderful Tonight Eric Clapton"),
            duration: "3:40",
          },
          {
            title: "All of Me",
            artist: "John Legend",
            spotifyUrl: spotifySearch("All of Me John Legend"),
            duration: "4:29",
          },
          {
            title: "Make You Feel My Love",
            artist: "Adele",
            spotifyUrl: spotifySearch("Make You Feel My Love Adele"),
            duration: "3:32",
          },
          {
            title: "I Will Always Love You",
            artist: "Whitney Houston",
            spotifyUrl: spotifySearch("I Will Always Love You Whitney Houston"),
            duration: "4:31",
          },
        ],
      },
    ],
  },
  {
    id: "focus",
    label: "Focus",
    emoji: "🎯",
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-50 to-purple-50",
    description: "Lock in and get stuff done. Zero distractions.",
    playlists: [
      {
        name: "Deep Focus",
        description: "Instrumental and ambient tracks for deep work",
        songs: [
          {
            title: "Experience",
            artist: "Ludovico Einaudi",
            spotifyUrl: spotifySearch("Experience Ludovico Einaudi"),
            duration: "5:15",
          },
          {
            title: "Intro",
            artist: "The xx",
            spotifyUrl: spotifySearch("Intro The xx"),
            duration: "2:07",
          },
          {
            title: "Comptine d'un autre été",
            artist: "Yann Tiersen",
            spotifyUrl: spotifySearch("Comptine autre ete Yann Tiersen"),
            duration: "2:20",
          },
          {
            title: "Nuvole Bianche",
            artist: "Ludovico Einaudi",
            spotifyUrl: spotifySearch("Nuvole Bianche Ludovico Einaudi"),
            duration: "5:57",
          },
          {
            title: "Time",
            artist: "Hans Zimmer",
            spotifyUrl: spotifySearch("Time Hans Zimmer Inception"),
            duration: "4:35",
          },
        ],
      },
      {
        name: "Electronic Flow",
        description: "Minimal electronic beats for coding sessions",
        songs: [
          {
            title: "Strobe",
            artist: "deadmau5",
            spotifyUrl: spotifySearch("Strobe deadmau5"),
            duration: "10:33",
          },
          {
            title: "Midnight City",
            artist: "M83",
            spotifyUrl: spotifySearch("Midnight City M83"),
            duration: "4:03",
          },
          {
            title: "Breathe",
            artist: "Télépopmusik",
            spotifyUrl: spotifySearch("Breathe Telepopmusik"),
            duration: "4:39",
          },
          {
            title: "Dayvan Cowboy",
            artist: "Boards of Canada",
            spotifyUrl: spotifySearch("Dayvan Cowboy Boards of Canada"),
            duration: "5:25",
          },
          {
            title: "Genesis",
            artist: "Grimes",
            spotifyUrl: spotifySearch("Genesis Grimes"),
            duration: "4:14",
          },
        ],
      },
    ],
  },
];
