import { describe, expect, it } from "vitest";

import { books, getBook, neighbours } from "@/content";

/** Phrases each brief forbids, keyed by book. */
const banned: Record<string, string[]> = {
  "vibe-coder": [
    "in today's fast-paced world",
    "let's dive in",
    "game-changer",
    "game changer",
    "unlock the power of",
    "supercharge",
    "crucial",
    "tapestry",
    "ever-evolving",
    "seamless",
    "whether you're a beginner or a pro",
  ],
  "cyber-security": [
    "delve",
    "ever-evolving",
    "digital landscape",
    "crucial",
    "paramount",
    "tapestry",
    "robust",
    "empower",
    "navigate the complexities",
    "it is important to note",
    "game-changer",
    "game changer",
  ],
};

describe.each(books.map((book) => [book.id, book] as const))("%s", (id, book) => {
  const text = JSON.stringify(book.sections).toLowerCase().replaceAll("’", "'");

  it("never uses a banned phrase", () => {
    const phrases = banned[id] ?? [];
    expect(phrases.length).toBeGreaterThan(0);
    for (const phrase of phrases) {
      expect(text, phrase).not.toContain(phrase);
    }
  });

  it("does not credit AI generation or carry a template credit", () => {
    expect(text).not.toMatch(/(written|generated|created|made) (by|with) (an? )?(ai|lovable)/);
  });

  it("opens with the title page and gives every section a unique address", () => {
    expect(book.sections[0]?.slug).toBe("title-page");
    expect(new Set(book.sections.map((s) => s.slug)).size).toBe(book.sections.length);
    expect(book.sections.some((s) => s.slug === book.startSlug)).toBe(true);
  });

  it("links the cover to the first section and stops at the last", () => {
    expect(neighbours(book, "")).toEqual({ next: "title-page" });
    expect(neighbours(book, book.sections.at(-1)?.slug ?? "").next).toBeUndefined();
  });
});

describe("the shelf", () => {
  it("holds Vibe Coder with six chapters and its cheat sheet", () => {
    const book = getBook("vibe-coder");
    expect(book?.sections.filter((s) => s.group === "chapters")).toHaveLength(6);
    expect(book?.sections.at(-1)?.slug).toBe("cheat-sheet");
  });
});
