import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BookLink } from "@/components/book/BookLink";
import { BookShell } from "@/components/book/BookShell";
import { ChapterNav } from "@/components/book/ChapterNav";
import { MissingPage, PageError } from "@/components/book/RouteStates";
import { COVER_SLUG, getBook } from "@/content";

export const Route = createFileRoute("/$book/")({
  loader: ({ params }) => {
    const book = getBook(params.book);
    if (!book) throw notFound();
    return {
      title: `${book.title}: ${book.subtitle}`,
      description: `${book.title} by ${book.author}. ${book.description}`,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Moo Books" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "book" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CoverPage,
  notFoundComponent: MissingPage,
  errorComponent: PageError,
});

function CoverPage() {
  const params = Route.useParams();
  const book = getBook(params.book);
  if (!book) return <MissingPage />;
  return (
    <BookShell book={book} current={COVER_SLUG}>
      <section className="mx-auto flex w-full max-w-[68ch] flex-col items-center px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="sr-only">
          {book.title}: {book.subtitle}, by {book.author}
        </h1>
        <img
          src={book.cover.url}
          alt={`Cover of ${book.title}: ${book.subtitle}, by ${book.author}, published by ${book.imprint}`}
          width={book.cover.width}
          height={book.cover.height}
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full max-w-md border border-border"
        />
        <BookLink
          book={book.id}
          slug={book.startSlug}
          className="mt-10 inline-flex items-center gap-2 border-b border-primary pb-1 font-sans text-sm font-semibold tracking-wide text-primary transition-colors hover:text-heading focus-visible:outline-2 focus-visible:outline-primary print:hidden"
        >
          Start reading <ArrowRight className="size-4" aria-hidden />
        </BookLink>
      </section>
      <ChapterNav book={book} slug={COVER_SLUG} />
    </BookShell>
  );
}
