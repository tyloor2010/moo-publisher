import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { cheatSheet } from "./cheatsheet";
import { copyright, preface, titlePage } from "./front";
import type { Section, SectionGroup } from "./types";

export type { Block, CalloutKind, Section, SectionGroup } from "./types";

export const book = {
  title: "Vibe Coder",
  subtitle: "A Practical Guide to Vibe Coding",
  author: "Mohamed Nasser",
  imprint: "Moo®",
} as const;

/** Reading order. The cover lives at "/" and is not a section. */
export const sections: Section[] = [
  titlePage,
  copyright,
  preface,
  ch1,
  ch2,
  ch3,
  ch4,
  ch5,
  ch6,
  cheatSheet,
];

export const groupLabels: Record<SectionGroup, string> = {
  front: "Front Matter",
  chapters: "Chapters",
  back: "Back Matter",
};

export const COVER_SLUG = "";

export function getSection(slug: string): Section | undefined {
  return sections.find((section) => section.slug === slug);
}

export function labelFor(slug: string): string {
  if (slug === COVER_SLUG) return "Cover";
  return getSection(slug)?.navLabel ?? "";
}

/** Previous and next stops in reading order, cover included. */
export function neighbours(slug: string): { prev?: string; next?: string } {
  const order = [COVER_SLUG, ...sections.map((section) => section.slug)];
  const index = order.indexOf(slug);
  if (index === -1) return {};
  const result: { prev?: string; next?: string } = {};
  const prev = index > 0 ? order[index - 1] : undefined;
  const next = order[index + 1];
  if (prev !== undefined) result.prev = prev;
  if (next !== undefined) result.next = next;
  return result;
}
