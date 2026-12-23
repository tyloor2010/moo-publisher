import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import cover from "@/assets/vibe-coder-cover.webp.asset.json";
import { SectionView } from "@/components/book/SectionView";
import { book, sections } from "@/content";

export const Route = createFileRoute("/print")({
  head: () => ({
    meta: [
      { title: "Vibe Coder: Print Edition" },
      { name: "description", content: "The whole of Vibe Coder on one page, ready to print or save as a PDF." },
      { property: "og:title", content: "Vibe Coder: Print Edition" },
      { property: "og:description", content: "The whole of Vibe Coder, ready to print or save as a PDF." },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PrintEdition,
});

function PrintEdition() {
  const [coverReady, setCoverReady] = useState(false);
  const opened = useRef(false);

  // Open the print dialog once, after the cover has arrived, so page 1 is never blank.
  useEffect(() => {
    if (!coverReady || opened.current) return;
    opened.current = true;
    window.print();
  }, [coverReady]);

  return (
    <div className="bg-background">
      <div className="sticky top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background px-4 py-3 font-sans print:hidden">
        <Link
          to="/"
          className="inline-flex min-w-0 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden />
          <span className="truncate">Back to the book</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center gap-2 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Printer className="size-4" aria-hidden /> Print / Save as PDF
        </button>
      </div>

      <div className="print-cover mx-auto max-w-md px-5 py-10 print:max-w-none print:p-0">
        <img
          ref={(node) => {
            if (node?.complete) setCoverReady(true);
          }}
          onLoad={() => setCoverReady(true)}
          onError={() => setCoverReady(true)}
          src={cover.url}
          alt={`Cover of ${book.title}: ${book.subtitle}, by ${book.author}`}
          width={864}
          height={1132}
          fetchPriority="high"
          className="h-auto w-full border border-border"
        />
      </div>

      {sections.map((section) => (
        <div key={section.slug} className="print-page border-t border-border print:border-0">
          <SectionView section={section} />
        </div>
      ))}
    </div>
  );
}
