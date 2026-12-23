import { describe, expect, it } from "vitest";

import { neighbours, sections } from "@/content";

const banned = [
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
];

describe("book content", () => {
  it("never uses a banned phrase", () => {
    const text = JSON.stringify(sections).toLowerCase().replaceAll("’", "'");
    for (const phrase of banned) {
      expect(text, phrase).not.toContain(phrase);
    }
  });

  it("has six chapters, front matter and the cheat sheet, each with a unique address", () => {
    expect(sections.filter((s) => s.group === "chapters")).toHaveLength(6);
    expect(sections.filter((s) => s.group === "front").map((s) => s.slug)).toEqual([
      "title-page",
      "copyright",
      "preface",
    ]);
    expect(sections.at(-1)?.slug).toBe("cheat-sheet");
    expect(new Set(sections.map((s) => s.slug)).size).toBe(sections.length);
  });

  it("does not credit AI generation anywhere", () => {
    const text = JSON.stringify(sections).toLowerCase();
    expect(text).not.toMatch(/(written|generated|created) (by|with) (an? )?ai/);
  });

  it("links the cover to the first section and stops at the last", () => {
    expect(neighbours("")).toEqual({ next: "title-page" });
    expect(neighbours("cheat-sheet")).toEqual({ prev: "shipping-without-embarrassment" });
  });
});
