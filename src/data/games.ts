export interface ReleasedGame {
  slug: "below-the-blue" | "break-out";
  number: string;
  title: string;
  url: string;
  pitch: string;
  details: string;
  tags: string[];
  jam: string;
  tech: string;
  platformNote: string;
  controls: string;
  coverSrc: string;
  coverAlt: string;
  webmSrc: string;
  mp4Src: string;
  jsonLdGenres: string[];
  accentColor: string;
}

export const STUDIO_TAGLINE = "From nothing, to Something.";
export const STUDIO_SECONDARY_TAGLINE = "Learning to create. Creating to learn.";
export const STUDIO_ITCH_URL = "https://seraphimstudio.itch.io";
export const STUDIO_GITHUB_URL = "https://github.com/rajeshmohanty007-ui";
export const STUDIO_EMAIL = "razeshmohanty007@gmail.com";

export const RELEASED_GAMES: ReleasedGame[] = [
  {
    slug: "below-the-blue",
    number: "01",
    title: "Below the Blue",
    url: "https://seraphimstudio.itch.io/below-the-blue",
    pitch:
      "A tense underwater survival game. A submarine is flooded, the crew is gone, and oxygen is running out.",
    details:
      "Navigate 10 to 12 connected chambers, fight sharks and octopuses with hammers that have limited durability while oxygen constantly depletes, and clear every chamber to reach the escape pod.",
    tags: ["Survival", "Action", "Phaser 3", "Browser"],
    jam: "February Forging Jam",
    tech: "Phaser 3 · HTML5 · Built solo",
    platformNote: "Browser (HTML5)",
    controls: "WASD or Arrow keys to move · Mouse click or key to attack",
    coverSrc: "/games/below-the-blue/cover.png",
    coverAlt:
      "Below the Blue game cover — underwater submarine survival game by Seraphim Studio",
    webmSrc: "/games/below-the-blue/preview.webm",
    mp4Src: "/games/below-the-blue/preview.mp4",
    jsonLdGenres: ["Survival", "Action"],
    accentColor: "#38bdf8",
  },
  {
    slug: "break-out",
    number: "02",
    title: "Break Out",
    url: "https://seraphimstudio.itch.io/break-out",
    pitch:
      "A fast-paced 2D stealth platformer. Infiltrate a facility, evade security sentinels, collect every mission star and reach extraction.",
    details:
      "Face patrol AI sentinels that follow waypoints, climb ladders, and chase you across multi-floor pixel art cyber levels with four enemy types plus spike and thorn hazards.",
    tags: ["Stealth", "Platformer", "Pixel Art", "Browser"],
    jam: "Pixelmancers V_1.0",
    tech: "Phaser 3 + Vite · HTML5 · No generative AI was used",
    platformNote: "Desktop / PC only (no mobile controls)",
    controls:
      "A/D or Arrows to move · Space/W/Up to jump · W/S to climb · ESC for level select",
    coverSrc: "/games/break-out/cover.png",
    coverAlt:
      "Break Out game cover — 2D pixel art cyber stealth platformer by Seraphim Studio",
    webmSrc: "/games/break-out/preview.webm",
    mp4Src: "/games/break-out/preview.mp4",
    jsonLdGenres: ["Stealth", "Platformer"],
    accentColor: "#f55fff",
  },
];
