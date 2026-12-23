import { describe, expect, it } from "vitest";

import { books } from "@/content";
import { catalogue } from "@/content/catalogue";

import { staticPages } from "../../scripts/static-pages";

describe("static site page list", () => {
  it("lists every showcase page and every reader page, and nothing else", () => {
    const expected = [
      "/",
      ...catalogue.map((title) => `/books/${title.id}`),
      ...books.flatMap((book) => [
        `/${book.id}`,
        `/${book.id}/print`,
        ...book.sections.map((section) => `/${book.id}/${section.slug}`),
      ]),
    ];
    expect([...staticPages(process.cwd())].sort()).toEqual([...expected].sort());
  });
});
