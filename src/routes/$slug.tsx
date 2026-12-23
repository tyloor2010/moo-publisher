import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { BookShell } from "@/components/book/BookShell";
import { ChapterNav } from "@/components/book/ChapterNav";
import { SectionView } from "@/components/book/SectionView";
import { getSection } from "@/content";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const section = getSection(params.slug);
    if (!section) throw notFound();
    return {
      title: section.kicker ? `${section.kicker}: ${section.title}` : section.title,
      description: section.lede || `${section.title}, from Vibe Coder by Mohamed Nasser.`,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Vibe Coder" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} | Vibe Coder`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: SectionPage,
  notFoundComponent: MissingPage,
  errorComponent: SectionError,
});

function SectionPage() {
  const { slug } = Route.useParams();
  const section = getSection(slug);
  if (!section) return <MissingPage />;
  return (
    <BookShell current={slug}>
      <SectionView section={section} />
      <ChapterNav slug={slug} />
    </BookShell>
  );
}

function MissingPage() {
  return (
    <BookShell current="missing">
      <div className="mx-auto max-w-[68ch] px-5 py-24 sm:px-8">
        <h1 className="font-sans text-3xl font-semibold text-heading">This page isn't in the book</h1>
        <p className="mt-4">Pick a chapter from the contents, or go back to the cover.</p>
        <Link to="/" className="mt-6 inline-block font-sans text-sm font-semibold text-primary">
          Back to the cover
        </Link>
      </div>
    </BookShell>
  );
}

function SectionError({ error }: ErrorComponentProps) {
  return (
    <div className="mx-auto max-w-[68ch] px-5 py-24 sm:px-8">
      <h1 className="font-sans text-3xl font-semibold text-heading">This page didn't load</h1>
      <p className="mt-4 text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Link to="/" className="mt-6 inline-block font-sans text-sm font-semibold text-primary">
        Back to the cover
      </Link>
    </div>
  );
}
