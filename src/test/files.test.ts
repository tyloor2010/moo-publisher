import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { books } from "@/content";
import { catalogue } from "@/content/catalogue";

const onDisk = (url: string) =>
  join(process.cwd(), "public", url.slice(import.meta.env.BASE_URL.length));

describe("book files shipped with the site", () => {
  it("has every cover and PDF in public/files, with the stated PDF size", () => {
    for (const title of catalogue) {
      expect(existsSync(onDisk(title.cover.url)), title.cover.url).toBe(true);
      expect(statSync(onDisk(title.pdf.url)).size, title.pdf.url).toBe(title.pdf.bytes);
    }
    for (const book of books) {
      expect(existsSync(onDisk(book.cover.url)), book.cover.url).toBe(true);
    }
  });
});
