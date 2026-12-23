import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import cover from "@/assets/vibe-coder-cover.webp.asset.json";
import { BookLink } from "@/components/book/BookLink";
import { BookShell } from "@/components/book/BookShell";
import { ChapterNav } from "@/components/book/ChapterNav";
import { book, COVER_SLUG } from "@/content";

const description =
  "Vibe Coder by Mohamed Nasser: a practical guide to building real software with AI agents, from the first prompt to a safe launch.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vibe Coder: A Practical Guide to Vibe Coding" },
      { name: "description", content: description },
      { property: "og:title", content: "Vibe Coder: A Practical Guide to Vibe Coding" },
      { property: "og:description", content: description },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoverPage,
});

function CoverPage() {
  return (
    <BookShell current={COVER_SLUG}>
      <section className="mx-auto flex w-full max-w-[68ch] flex-col items-center px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="sr-only">
          {book.title}: {book.subtitle}, by {book.author}
        </h1>
        <img
          src={cover.url}
          alt={`Cover of ${book.title}: ${book.subtitle}, by ${book.author}, published by ${book.imprint}`}
          width={864}
          height={1132}
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full max-w-md border border-border"
        />
        <BookLink
          slug="preface"
          className="mt-10 inline-flex items-center gap-2 border-b border-primary pb-1 font-sans text-sm font-semibold tracking-wide text-primary transition-colors hover:text-heading focus-visible:outline-2 focus-visible:outline-primary print:hidden"
        >
          Start reading <ArrowRight className="size-4" aria-hidden />
        </BookLink>
      </section>
      <ChapterNav slug={COVER_SLUG} />
    </BookShell>
  );
}
