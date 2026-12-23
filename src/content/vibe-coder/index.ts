import { fileUrl } from "@/content/files";
import type { Book } from "../types";
import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { cheatSheet } from "./cheatsheet";
import { copyright, preface, titlePage } from "./front";

export const vibeCoder: Book = {
  id: "vibe-coder",
  title: "Vibe Coder",
  titleLines: ["Vibe", "Coder"],
  subtitle: "A Practical Guide to Vibe Coding",
  author: "Mohamed Nasser",
  imprint: "Moo®",
  description:
    "A practical guide to building real software with AI agents, from the first prompt to a safe launch.",
  cover: { url: fileUrl("vibe-coder-cover.webp"), width: 864, height: 1132 },
  startSlug: "preface",
  sections: [titlePage, copyright, preface, ch1, ch2, ch3, ch4, ch5, ch6, cheatSheet],
  print: { size: "A4", margin: "18mm 17mm 20mm", fontSize: "10.5pt", runningHeads: false },
};
