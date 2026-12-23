import { createFileRoute, notFound } from "@tanstack/react-router";

import { BookShell } from "@/components/book/BookShell";
import { ChapterNav } from "@/components/book/ChapterNav";
import { MissingPage, PageError } from "@/components/book/RouteStates";
import { SectionView } from "@/components/book/SectionView";
import { getBook, getSection } from "@/content";

export const Route = createFileRoute("/$book/$slug")({
  loader: ({ params }) => {
    const book = getBook(params.book);
    const section = book ? getSection(book, params.slug) : undefined;
    if (!book || !section) throw notFound();
    return {
      title: `${section.kicker ? `${section.kicker}: ` : ""}${section.title} | ${book.title}`,
      description: section.lede || `${section.title}, from ${book.title} by ${book.author}.`,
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
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: SectionPage,
  notFoundComponent: MissingPage,
  errorComponent: PageError,
});

function SectionPage() {
  const params = Route.useParams();
  const book = getBook(params.book);
  const section = book ? getSection(book, params.slug) : undefined;
  if (!book || !section) return <MissingPage />;
  return (
    <BookShell book={book} current={section.slug}>
      <SectionView book={book} section={section} />
      <ChapterNav book={book} slug={section.slug} />
    </BookShell>
  );
}
