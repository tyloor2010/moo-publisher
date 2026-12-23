import { cyberSecurity } from "./cyber-security";
import type { Book, Section, SectionGroup } from "./types";
import { vibeCoder } from "./vibe-coder";

export type { Block, Book, CalloutKind, Section, SectionGroup } from "./types";

/** Every book on the shelf, in display order. */
export const books: Book[] = [vibeCoder, cyberSecurity];

export const groupLabels: Record<SectionGroup, string> = {
  front: "Front Matter",
  chapters: "Chapters",
  back: "Back Matter",
};

/** The cover sits at /<book>/ and is not a section. */
export const COVER_SLUG = "";

export function getBook(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function getSection(book: Book, slug: string): Section | undefined {
  return book.sections.find((section) => section.slug === slug);
}

export function labelFor(book: Book, slug: string): string {
  if (slug === COVER_SLUG) return "Cover";
  return getSection(book, slug)?.navLabel ?? "";
}

/** Previous and next stops in reading order, cover included. */
export function neighbours(book: Book, slug: string): { prev?: string; next?: string } {
  const order = [COVER_SLUG, ...book.sections.map((section) => section.slug)];
  const index = order.indexOf(slug);
  if (index === -1) return {};
  const result: { prev?: string; next?: string } = {};
  const prev = index > 0 ? order[index - 1] : undefined;
  const next = order[index + 1];
  if (prev !== undefined) result.prev = prev;
  if (next !== undefined) result.next = next;
  return result;
}
