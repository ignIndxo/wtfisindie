import { groupByNight } from "./gallery";

// Every photo in src/content/gallery/<date>-<night-name>/. A glob, so an empty
// gallery is fine: it just finds nothing.
const files = import.meta.glob<ImageMetadata>(
  "../content/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

/** All nights with photos, newest first. */
export function getNights() {
  return groupByNight(files);
}
