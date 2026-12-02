/**
 * Converts a display title/name into a URL-safe lowercase hyphenated slug.
 */
export function slugify(input: string): string {
  return String(input || "")
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u0980-\u09FF]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Checks whether another item in the collection already uses the normalized slug.
 */
export function hasSlugCollision(
  items: ReadonlyArray<{ id: string; slug?: string }>,
  candidateSlug: string,
  ignoreId?: string
): boolean {
  const normalized = slugify(candidateSlug);
  if (!normalized) return false;
  return items.some(
    (item) =>
      item.id !== ignoreId &&
      slugify(item.slug || item.id) === normalized
  );
}
