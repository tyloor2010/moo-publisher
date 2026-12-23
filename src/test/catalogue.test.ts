import { describe, expect, it } from "vitest";

import { getBook } from "@/content";
import { catalogue } from "@/content/catalogue";

describe("showcase catalogue", () => {
  it("gives every title its own address", () => {
    const ids = catalogue.map((title) => title.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("offers Read online only for books the reader holds", () => {
    for (const title of catalogue) {
      if (title.readId) expect(getBook(title.readId), title.id).toBeDefined();
    }
  });
});
