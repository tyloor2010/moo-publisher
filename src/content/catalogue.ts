import { fileUrl } from "@/content/files";
export type TitleKind = "Book" | "Research report";

/** One title in the Moo showcase. Readable books also name their reader in `readId`. */
export type CatalogueTitle = {
  /** Address segment: /books/<id> */
  id: string;
  title: string;
  subtitle: string;
  author: string;
  kind: TitleKind;
  pages: number;
  description: string;
  cover: { url: string; width: number; height: number };
  pdf: { url: string; filename: string; bytes: number };
  /** Id of the book in the online reader, when the title can be read on the site. */
  readId?: string;
};

export const catalogue: CatalogueTitle[] = [
  {
    id: "inside-software-engineering",
    title: "Inside Software Engineering",
    subtitle: "A Practical Guide to Software Development and Engineering",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 712,
    description:
      "The work that surrounds the code: deciding what a program should do, understanding the machine and the network it runs on, storing data that has to outlive the process, and running it for real people. Forty-eight chapters, followed by a nine-chapter project that designs a full exam platform from scratch.",
    cover: { url: fileUrl("inside-software-engineering-cover.webp"), width: 800, height: 1049 },
    pdf: {
      url: fileUrl("inside-software-engineering.pdf"),
      filename: "Inside Software Engineering.pdf",
      bytes: 2267670,
    },
  },
  {
    id: "thinking-machines",
    title: "Thinking Machines",
    subtitle: "A Practical Guide to Building Intelligent Systems",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 583,
    description:
      "How intelligent systems are built, from the mathematics underneath to the decisions a production team has to make. Sixteen parts and fifty-two chapters, with equations, diagrams and Python listings you can run yourself.",
    cover: { url: fileUrl("thinking-machines-cover.webp"), width: 800, height: 1049 },
    pdf: {
      url: fileUrl("thinking-machines.pdf"),
      filename: "Thinking Machines.pdf",
      bytes: 4626299,
    },
  },
  {
    id: "urban-shield-link",
    title: "Urban Shield & Link",
    subtitle:
      "Dual-Pipeline Edge Computing System for Urban Intelligence & Missing Persons Detection",
    author: "Mohamed Nasser & Alaa Hani",
    kind: "Research report",
    pages: 20,
    description:
      "A VisionTrack AI report. One camera and one Raspberry Pi 4 run two computer vision pipelines at once: one maps urban hazards, the other searches for registered missing people, with faces blurred at capture to protect privacy.",
    cover: { url: fileUrl("urban-shield-link-cover.webp"), width: 800, height: 1133 },
    pdf: {
      url: fileUrl("urban-shield-link.pdf"),
      filename: "Urban Shield & Link.pdf",
      bytes: 6885774,
    },
  },
  {
    id: "vibe-coder",
    title: "Vibe Coder",
    subtitle: "A Practical Guide to Vibe Coding",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 38,
    description:
      "A practical guide to building real software with AI agents, from the first prompt to a safe launch. Six chapters and a cheat sheet.",
    cover: { url: fileUrl("vibe-coder-cover.webp"), width: 864, height: 1132 },
    pdf: { url: fileUrl("vibe-coder.pdf"), filename: "Vibe Coder.pdf", bytes: 1362665 },
    readId: "vibe-coder",
  },
  {
    id: "aerocore-x",
    title: "AeroCore-X (LiteWing-S3)",
    subtitle: "Unibody PCB-Frame Micro-Drone with Active Height Hold",
    author: "Mohamed Nasser",
    kind: "Research report",
    pages: 7,
    description:
      "A low-cost, open-source micro-quadcopter built around an ESP32-S3, where the circuit board itself is the airframe. The report covers the build, the parts list, and the electrical and mechanical failures found and solved along the way.",
    cover: { url: fileUrl("aerocore-x-cover.webp"), width: 800, height: 1132 },
    pdf: { url: fileUrl("aerocore-x.pdf"), filename: "AeroCore-X.pdf", bytes: 1052517 },
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    subtitle: "A Practical Guide to Cyber Security",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 66,
    description:
      "A pocket handbook on how systems break and how to defend them: networking, web security, Linux and identity hardening, detection and incident response.",
    cover: { url: fileUrl("cyber-security-cover.webp"), width: 864, height: 1132 },
    pdf: { url: fileUrl("cyber-security.pdf"), filename: "Cyber Security.pdf", bytes: 1346764 },
    readId: "cyber-security",
  },
  {
    id: "signalx",
    title: "SignalX",
    subtitle: "Modular Multi-Protocol RF/IoT Analyzer for Wireless Signal Research",
    author: "Mohamed Nasser",
    kind: "Research report",
    pages: 7,
    description:
      "An open-source alternative to commercial handheld wireless research tools, built from a display-integrated ESP32 board and swappable modules for infrared, NFC, sub-GHz radio and GPS. Includes the parts list and a step-by-step wiring guide.",
    cover: { url: fileUrl("signalx-cover.webp"), width: 800, height: 1132 },
    pdf: { url: fileUrl("signalx.pdf"), filename: "SignalX.pdf", bytes: 682083 },
  },
  {
    id: "the-dev-field-book",
    title: "The Dev Field Book",
    subtitle: "30 chapters of practical reference for web, robotics, games and AI.",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 93,
    description:
      "A practical reference for web development, robotics, games and AI. Code to copy, tables to print and shortcuts to keep nearby while you build.",
    cover: { url: fileUrl("dev-field-book-illustrated-cover.jpeg"), width: 1465, height: 1920 },
    pdf: {
      url: fileUrl("the-dev-field-book.pdf"),
      filename: "The Dev Field Book.pdf",
      bytes: 6112901,
    },
  },
  {
    id: "perfect-essay",
    title: "How to Write a Perfect Essay",
    subtitle: "A practical guide to planning, drafting and editing an essay.",
    author: "Mohamed Nasser",
    kind: "Book",
    pages: 24,
    description:
      "Nineteen short chapters take you from reading the question to the final edit, with a fully annotated essay, three worksheets and a one-page checklist.",
    cover: { url: fileUrl("perfect-essay-illustrated-cover.webp"), width: 800, height: 1048 },
    pdf: {
      url: fileUrl("perfect-essay.pdf"),
      filename: "How to Write a Perfect Essay.pdf",
      bytes: 121702,
    },
  },
];

export function getTitle(id: string): CatalogueTitle | undefined {
  return catalogue.find((title) => title.id === id);
}

export function fileSize(bytes: number): string {
  return `${(bytes / 1_048_576).toFixed(1)} MB`;
}
