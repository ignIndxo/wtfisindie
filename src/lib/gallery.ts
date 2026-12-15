/** A night's photos: the folder `2026-12-10-winter-wunderland` holds that night's pictures. */
export interface Night {
  /** The folder name. */
  folder: string;
  /** YYYY-MM-DD */
  date: string;
  /** "winter wunderland": the folder name without its date, hyphens as spaces. */
  title: string;
}

export interface NightPhotos<T> {
  night: Night;
  photos: T[];
}

const FOLDER = /^(\d{4}-\d{2}-\d{2})-(.+)$/;

export function parseNightFolder(folder: string): Night | undefined {
  const match = FOLDER.exec(folder);
  if (!match) return undefined;
  const [, date, name] = match;
  // Reject impossible dates such as 2026-13-45 or 2026-02-30.
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return undefined;
  }
  return { folder, date, title: name.replace(/-+/g, " ").trim() };
}

/** "10 DEC 2026", for a YYYY-MM-DD date. */
export function formatNightDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${date}T00:00:00Z`))
    .toUpperCase();
}

/**
 * Group photos by night, newest night first and each night's photos in file
 * name order. `files` maps a path ending in `<folder>/<file>` to the photo.
 * A badly named folder fails the build, so no photos quietly go missing.
 */
export function groupByNight<T>(files: Record<string, T>): NightPhotos<T>[] {
  const nights = new Map<string, NightPhotos<T>>();
  const badFolders = new Set<string>();

  for (const path of Object.keys(files).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))) {
    const [folder] = path.split("/").slice(-2);
    const night = parseNightFolder(folder);
    if (!night) {
      badFolders.add(folder);
      continue;
    }
    const entry = nights.get(folder) ?? { night, photos: [] };
    entry.photos.push(files[path]);
    nights.set(folder, entry);
  }

  if (badFolders.size > 0) {
    throw new Error(
      `Gallery folder names must look like 2026-12-10-night-name. Rename: ${[...badFolders].join(", ")}`,
    );
  }

  return [...nights.values()].sort(
    (a, b) => b.night.date.localeCompare(a.night.date) || a.night.folder.localeCompare(b.night.folder),
  );
}
