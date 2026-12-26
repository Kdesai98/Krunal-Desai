import type { Media } from "@/payload/payload-types";

// Keep the client payload limited to display metadata.
export function photosOf(items: (Media | string | undefined | null)[]) {
  return items.flatMap(item => item && typeof item !== "string" && item.filename
    ? [{ filename: item.filename, alt: item.alt, width: item.width, height: item.height }]
    : []);
}
