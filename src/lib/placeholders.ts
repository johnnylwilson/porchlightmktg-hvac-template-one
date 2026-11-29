/**
 * Demo-only placeholder blog cards (shown while PUBLIC_SHOW_PLACEHOLDERS=true).
 * The list is empty now that every service has a real post; add entries to src/data/placeholder-posts.json
 * to demo extra cards. Typed here so an empty JSON array still type-checks.
 */
import raw from '../data/placeholder-posts.json';

export interface PlaceholderPost {
  category: string;
  /** Service slug the card belongs to. */
  categorySlug: string;
  title: string;
  image: { src: string; alt: string; width: number; height: number };
}

export const placeholderPosts = raw as unknown as PlaceholderPost[];
