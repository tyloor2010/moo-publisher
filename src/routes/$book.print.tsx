import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MissingPage, PageError } from "@/components/book/RouteStates";
import { SectionView } from "@/components/book/SectionView";
import { getBook, type Book } from "@/content";

export const Route = createFileRoute("/$book/print")({
  loader: ({ params }) => {
    const book = getBook(params.book);
    if (!book) throw notFound();
    return { title: `${book.title}: Print Edition` };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.title ?? "Print Edition";
    const description = "The whole book on one page, ready to print or save as a PDF.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "book" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: PrintEdition,
  notFoundComponent: MissingPage,
  errorComponent: PageError,
});

const quote = (text: string) => `"${text.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

/** Page size, margins and, where the book asks for them, running heads and page numbers. */
function pageRules(book: Book): string {
  const rules = [
    `@page { size: ${book.print.size}; margin: ${book.print.margin}; }`,
    `@page :first { margin: 0; }`,
    `@media print { html { font-size: ${book.print.fontSize}; } }`,
  ];
  if (!book.print.runningHeads) return rules.join("\n");

  const face = `font-family: Inter, "Helvetica Neue", Arial, sans-serif; font-size: 7pt; letter-spacing: 0.05em; color: #555555;`;
  const folio = `@bottom-center { content: counter(page); ${face} }`;
  rules.push(`@page { ${folio} }`);
  rules.push(`@page cover { margin: 0; @bottom-center { content: none; } }`);
  rules.push(`@media print { .print-cover { page: cover; } }`);
  for (const section of book.sections) {
    if (section.group === "front") continue;
    const name = `s-${section.slug}`;
    rules.push(
      `@page ${name} { @top-left { content: ${quote(book.title)}; ${face} } @top-right { content: ${quote(section.title)}; ${face} } ${folio} }`,
    );
    rules.push(`@media print { #print-${section.slug} { page: ${name}; } }`);
  }
  return rules.join("\n");
}

function PrintEdition() {
  const params = Route.useParams();
  const book = getBook(params.book);
  const [coverReady, setCoverReady] = useState(false);
  const opened = useRef(false);

  // Open the print dialog once, after the cover has arrived, so page 1 is never blank.
  useEffect(() => {
    if (!coverReady || opened.current) return;
    opened.current = true;
    window.print();
  }, [coverReady]);

  if (!book) return <MissingPage />;

  return (
    <div
      data-book={book.id}
      {...(book.print.runningHeads ? { "data-print-stack": "" } : {})}
      className="bg-background"
    >
      <style dangerouslySetInnerHTML={{ __html: pageRules(book) }} />
      <div className="sticky top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background px-4 py-3 font-sans print:hidden">
        <Link
          to="/$book"
          params={{ book: book.id }}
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
          src={book.cover.url}
          alt={`Cover of ${book.title}: ${book.subtitle}, by ${book.author}`}
          width={book.cover.width}
          height={book.cover.height}
          fetchPriority="high"
          className="h-auto w-full border border-border"
        />
      </div>

      {book.sections.map((section) => (
        <div
          key={section.slug}
          id={`print-${section.slug}`}
          className="print-page border-t border-border print:border-0"
        >
          <SectionView book={book} section={section} />
        </div>
      ))}
    </div>
  );
}
