export type CalloutKind = "rule" | "dont" | "note";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "check"; items: string[] }
  | { t: "callout"; kind: CalloutKind; text: string }
  | {
      t: "compare";
      badLabel: string;
      goodLabel: string;
      bad: string;
      badNote: string;
      good: string;
      goodNote: string;
    }
  | { t: "code"; label: string; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "small"; text: string }
  | { t: "titlepage" };

export type SectionGroup = "front" | "chapters" | "back";

export type Section = {
  slug: string;
  group: SectionGroup;
  /** Small line above the title, e.g. "Chapter 1". Empty for none. */
  kicker: string;
  title: string;
  /** Label used in the contents list and prev/next links. */
  navLabel: string;
  /** One-sentence summary under the title. Empty for none. */
  lede: string;
  /** When true the section renders its blocks only, with no heading. */
  plain: boolean;
  blocks: Block[];
};

export const p = (text: string): Block => ({ t: "p", text });
export const h2 = (text: string): Block => ({ t: "h2", text });
export const h3 = (text: string): Block => ({ t: "h3", text });
export const ul = (...items: string[]): Block => ({ t: "ul", items });
export const ol = (...items: string[]): Block => ({ t: "ol", items });
export const check = (...items: string[]): Block => ({ t: "check", items });
export const rule = (text: string): Block => ({ t: "callout", kind: "rule", text });
export const dont = (text: string): Block => ({ t: "callout", kind: "dont", text });
export const note = (text: string): Block => ({ t: "callout", kind: "note", text });
export const code = (label: string, text: string): Block => ({ t: "code", label, text });
export const small = (text: string): Block => ({ t: "small", text });
export const table = (head: string[], rows: string[][]): Block => ({ t: "table", head, rows });
export const compare = (c: {
  bad: string;
  badNote: string;
  good: string;
  goodNote: string;
  badLabel?: string;
  goodLabel?: string;
}): Block => ({
  t: "compare",
  badLabel: c.badLabel ?? "Bad Prompt",
  goodLabel: c.goodLabel ?? "Good Prompt",
  bad: c.bad,
  badNote: c.badNote,
  good: c.good,
  goodNote: c.goodNote,
});

/** Vulnerable pattern next to its patched form. */
export const fix = (c: { bad: string; badNote: string; good: string; goodNote: string }): Block =>
  compare({ ...c, badLabel: "Vulnerable", goodLabel: "Fixed" });

export type Book = {
  /** Address segment: /<id>/... */
  id: string;
  title: string;
  /** The title as it is stacked on the cover and title page. */
  titleLines: string[];
  subtitle: string;
  author: string;
  imprint: string;
  description: string;
  cover: { url: string; width: number; height: number };
  /** Where "Start reading" on the cover goes. */
  startSlug: string;
  sections: Section[];
  print: {
    /** CSS page size, e.g. "A4" or "5.5in 8.5in". */
    size: string;
    margin: string;
    fontSize: string;
    /** Book title left, chapter title right, page number at the foot. */
    runningHeads: boolean;
  };
};
