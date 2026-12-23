import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Download } from "lucide-react";

import { MissingPage, PageError } from "@/components/book/RouteStates";
import { CoverBoard, SiteFrame } from "@/components/showcase/Showcase";
import { BookPreview } from "@/components/showcase/BookPreview";
import { catalogue, fileSize, getTitle } from "@/content/catalogue";

export const Route = createFileRoute("/books/$id")({
  loader: ({ params }) => {
    const title = getTitle(params.id);
    if (!title) throw notFound();
    return {
      title: `${title.title} by ${title.author} | Moo`,
      description: title.description,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Moo" }, { name: "robots", content: "noindex" }] };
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
  component: TitlePage,
  notFoundComponent: MissingPage,
  errorComponent: PageError,
});

function TitlePage() {
  const { id } = Route.useParams();
  const title = getTitle(id);
  if (!title) return <MissingPage />;
  const others = catalogue.filter((other) => other.id !== title.id);

  return (
    <SiteFrame>
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <ArrowLeft className="size-4" aria-hidden /> All books
      </Link>

      <article className="mt-5 grid gap-8 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-12">
        <img
          src={title.cover.url}
          alt={`Cover of ${title.title}: ${title.subtitle}`}
          width={title.cover.width}
          height={title.cover.height}
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full max-w-sm rounded-2xl border border-border"
        />
        <div className="min-w-0 md:py-4">
          <p className="text-sm font-medium text-primary">{title.kind}</p>
          <h1 className="mt-2 text-3xl leading-tight font-semibold tracking-tight text-heading sm:text-4xl">
            {title.title}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">{title.subtitle}</p>
          <p className="mt-4 text-sm font-medium text-heading">{title.author}</p>
          <p className="mt-6 max-w-prose leading-relaxed text-foreground">{title.description}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            {title.pages} pages · PDF · {fileSize(title.pdf.bytes)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={title.pdf.url}
              download={title.pdf.filename}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Download className="size-4" aria-hidden /> Download PDF
            </a>
            <BookPreview title={title} />
            {title.readId ? (
              <Link
                to="/$book"
                params={{ book: title.readId }}
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <BookOpen className="size-4" aria-hidden /> Read online
              </Link>
            ) : null}
          </div>
        </div>
      </article>

      <section className="mt-16">
        <p className="mb-5 text-sm font-semibold text-heading">More from Moo</p>
        <CoverBoard titles={others} />
      </section>
    </SiteFrame>
  );
}
