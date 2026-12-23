import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { CatalogueTitle } from "@/content/catalogue";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col font-sans text-base leading-normal">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          to="/"
          aria-label="Moo, all books"
          className="text-2xl font-bold tracking-tight text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Moo<sup className="text-xs">®</sup>
        </Link>
        <span className="text-sm text-muted-foreground">Books &amp; research</span>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 sm:px-6">{children}</main>
      <footer className="mx-auto w-full max-w-6xl px-4 py-8 text-sm text-muted-foreground sm:px-6">
        © 2026 Moo
      </footer>
    </div>
  );
}

/** Covers on a pin board, each at its own height. `eager` marks the covers seen first. */
export function CoverBoard({ titles, eager = 0 }: { titles: CatalogueTitle[]; eager?: number }) {
  return (
    <ul className="grid grid-cols-2 items-start gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {titles.map((title, index) => (
        <li key={title.id} data-title={title.id} className="min-w-0">
          <Link
            to="/books/$id"
            params={{ id: title.id }}
            className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <img
                src={title.cover.url}
                alt={`Cover of ${title.title}`}
                width={title.cover.width}
                height={title.cover.height}
                decoding="async"
                {...(index === 0 && eager > 0 ? { fetchPriority: "high" as const } : {})}
                {...(index >= eager ? { loading: "lazy" as const } : {})}
                className="h-auto w-full"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/10"
              />
            </div>
            <h2 className="mt-2.5 px-1 text-sm leading-snug font-semibold text-heading">
              {title.title}
            </h2>
            <p className="px-1 text-sm text-muted-foreground">{title.author}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
