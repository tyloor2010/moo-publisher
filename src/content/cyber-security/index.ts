import { fileUrl } from "@/content/files";
import type { Book } from "../types";
import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { beforeYouStart, copyright, titlePage } from "./front";
import { quickReference } from "./reference";

export const cyberSecurity: Book = {
  id: "cyber-security",
  title: "Cyber Security",
  titleLines: ["Cyber", "Security"],
  subtitle: "A Practical Guide to Cyber Security",
  author: "Mohamed Nasser",
  imprint: "Moo®",
  description:
    "A pocket handbook on how systems get broken and how to defend them: networks, web applications, Linux hardening, detection and incident response.",
  cover: { url: fileUrl("cyber-security-cover.webp"), width: 864, height: 1132 },
  startSlug: "before-you-start",
  sections: [titlePage, copyright, beforeYouStart, ch1, ch2, ch3, ch4, ch5, ch6, quickReference],
  print: { size: "5.5in 8.5in", margin: "17mm 14mm 17mm", fontSize: "9.5pt", runningHeads: true },
};
