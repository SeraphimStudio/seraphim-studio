import fs from "node:fs";
import path from "node:path";
import type { ReleasedGame } from "@/data/games";

export interface GameAssetAvailability {
  hasCover: boolean;
  hasWebm: boolean;
  hasMp4: boolean;
}

/**
 * Checks which media files exist under /public for a given game so missing
 * assets fall back gracefully without triggering broken requests.
 */
export function getGameAssetAvailability(
  slug: ReleasedGame["slug"],
): GameAssetAvailability {
  const baseDir = path.join(process.cwd(), "public", "games", slug);
  return {
    hasCover: fs.existsSync(path.join(baseDir, "cover.png")),
    hasWebm: fs.existsSync(path.join(baseDir, "preview.webm")),
    hasMp4: fs.existsSync(path.join(baseDir, "preview.mp4")),
  };
}
