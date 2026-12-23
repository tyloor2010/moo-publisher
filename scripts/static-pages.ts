import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Every address the site has, read from the content files, so the static build
 * (GitHub Pages) writes one HTML file per page. Adding a title or a chapter needs no edit here.
 */
export function staticPages(root: string): string[] {
  const content = join(root, "src/content");
  const pages = ["/"];

  const catalogue = readFileSync(join(content, "catalogue.ts"), "utf8");
  for (const match of catalogue.matchAll(/^\s{4}id: "([^"]+)"/gm)) {
    pages.push(`/books/${match[1]}`);
  }

  for (const entry of readdirSync(content, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const folder = join(content, entry.name);
    const index = readFileSync(join(folder, "index.ts"), "utf8");
    const id = /^\s{2}id: "([^"]+)"/m.exec(index)?.[1];
    if (!id) continue;
    pages.push(`/${id}`, `/${id}/print`);
    for (const file of readdirSync(folder)) {
      const source = readFileSync(join(folder, file), "utf8");
      for (const match of source.matchAll(/^\s{2}slug: "([^"]+)"/gm)) {
        pages.push(`/${id}/${match[1]}`);
      }
    }
  }
  return pages;
}
