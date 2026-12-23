import { createFileRoute, Link } from "@tanstack/react-router";

import { books } from "@/content";

const description =
  "Practical technical handbooks by Mohamed Nasser, published by Moo: Vibe Coder and Cyber Security. Read online or export to PDF.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moo Books: Vibe Coder and Cyber Security" },
      { name: "description", content: description },
      { property: "og:title", content: "Moo Books: Vibe Coder and Cyber Security" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shelf,
});

function Shelf() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-12 font-sans sm:px-8 sm:py-16">
      <p className="text-lg font-bold text-primary">Moo®</p>
      <h1 className="mt-6 text-4xl leading-tight font-semibold tracking-tight text-heading sm:text-5xl">
        Books
      </h1>
      <p className="mt-3 text-muted-foreground">By Mohamed Nasser. Read online or export to PDF.</p>
      <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2">
        {books.map((book, index) => (
          <li key={book.id} data-book={book.id} className="min-w-0">
            <Link
              to="/$book"
              params={{ book: book.id }}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <img
                src={book.cover.url}
                alt={`Cover of ${book.title}: ${book.subtitle}`}
                width={book.cover.width}
                height={book.cover.height}
                {...(index === 0 ? { fetchPriority: "high" as const } : {})}
                decoding="async"
                className="h-auto w-full border border-border transition-colors group-hover:border-primary"
              />
              <h2 className="mt-5 text-xl font-semibold text-heading group-hover:text-primary">
                {book.title}
              </h2>
              <p className="mt-1 text-primary">{book.subtitle}</p>
              <p className="mt-3 font-serif text-base leading-relaxed text-foreground">
                {book.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
