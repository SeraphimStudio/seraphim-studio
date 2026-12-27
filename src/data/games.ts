export interface GameScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ReleasedGame {
  slug: "orb-binder" | "below-the-blue" | "break-out";
  title: string;
  url: string;
  featured?: boolean;
  pitch: string;
  highlights?: string[];
  details: string;
  tags: string[];
  jam?: string;
  tech: string;
  platformNote: string;
  controls?: string;
  coverSrc: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  screenshots: GameScreenshot[];
  jsonLdGenres: string[];
  accentColor: string;
}

export const STUDIO_TAGLINE = "Every world tells a story.";
export const STUDIO_ITCH_URL = "https://seraphimstudio.itch.io";
export const STUDIO_GITHUB_URL = "https://github.com/rajeshmohanty007-ui";
export const STUDIO_EMAIL = "razeshmohanty007@gmail.com";

export const LATEST_RELEASE = {
  title: "OrbBinder",
  url: "https://orbbinder.seraphimstudio.in",
  pitch:
    "Bind fire, water, wind and earth into beams and outthink your enemies, turn by turn.",
  genres: ["Strategy", "Tactical", "Turn-Based"],
};

export const RELEASED_GAMES: ReleasedGame[] = [
  {
    slug: "orb-binder",
    title: "OrbBinder",
    url: "https://orbbinder.seraphimstudio.in",
    featured: true,
    pitch:
      "A turn-based battle game where you bind fire, water, wind and earth into beams.",
    highlights: [
      "Build each beam from core and particle choices on a coin budget.",
      "Face bosses like the Gale Hydra and Tide Colossus.",
      "Unlock Endless mode and climb the leaderboard.",
    ],
    details:
      "Draft elemental orbs each turn, pair a beam core with particle modifiers within your coin budget, exploit elemental matchups, and push deeper through boss encounters into Endless mode.",
    tags: ["Turn-Based", "Strategy", "Elemental", "Browser"],
    tech: "Phaser 3 · HTML5 · Built solo",
    platformNote: "Plays in desktop and mobile browsers",
    coverSrc: "/games/orb-binder/cover_final.png",
    coverWidth: 630,
    coverHeight: 500,
    coverAlt:
      "OrbBinder cover art — an armored hero summoning a glowing blue orb surrounded by purple shards in stone ruins",
    screenshots: [
      {
        src: "/games/orb-binder/Screenshot (81).png",
        alt: "OrbBinder title screen showing the armored hero seated by a lantern and brazier in stone ruins beside Start Game, Endless Mode, How to Play, and Records buttons",
        caption: "Sanctuary menu — campaign, Endless Mode & records",
        width: 2560,
        height: 1440,
      },
      {
        src: "/games/orb-binder/Screenshot (82).png",
        alt: "OrbBinder turn-based battle screen with the hero facing a water enemy, Core and Particle beam slots, Fire and Charge actions, and elemental orb shop",
        caption: "Turn-based combat — bind Core & Particle orbs into beams",
        width: 2560,
        height: 1440,
      },
    ],
    jsonLdGenres: ["Strategy", "Tactical", "Turn-Based"],
    accentColor: "#9955F0",
  },
  {
    slug: "below-the-blue",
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
    coverSrc: "/games/below-the-blue/btb-thumb.jpg",
    coverWidth: 640,
    coverHeight: 640,
    coverAlt:
      "Below the Blue cover art — a damaged submarine tilted in turbulent underwater currents with a diver illuminated inside the open hatch",
    screenshots: [],
    jsonLdGenres: ["Survival", "Action"],
    accentColor: "#3050E8",
  },
  {
    slug: "break-out",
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
    coverSrc: "/games/break-out/breakout.png",
    coverWidth: 630,
    coverHeight: 500,
    coverAlt:
      "Break Out cover art — pixel-art protagonist standing on a glowing green platform beneath a cyan ledge",
    screenshots: [
      {
        src: "/games/break-out/Screenshot (65).png",
        alt: "Break Out gameplay in Level 1 showing the player character on a cyber facility platform beside a ladder and crates",
        width: 2560,
        height: 1440,
      },
      {
        src: "/games/break-out/Screenshot (66).png",
        alt: "Break Out Level 1 platforming near the red extraction flag beneath an upper platform holding a mission star",
        width: 2560,
        height: 1440,
      },
      {
        src: "/games/break-out/Screenshot 2026-11-02 174454.png",
        alt: "Break Out multi-floor facility level overview showing vertical ladders, collectible yellow stars, hazards, and the extraction flag",
        width: 1246,
        height: 636,
      },
    ],
    jsonLdGenres: ["Stealth", "Platformer"],
    accentColor: "#F060FF",
  },
];
