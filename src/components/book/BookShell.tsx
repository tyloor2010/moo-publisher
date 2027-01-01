import { Link } from "@tanstack/react-router";
import { PanelLeft, Printer } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { COVER_SLUG, groupLabels, type Book, type SectionGroup } from "@/content";

import { BookLink } from "./BookLink";

function useScrollProgress(key: string) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    function measure() {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0);
    }
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [key]);
  return progress;
}

const groups: SectionGroup[] = ["front", "chapters", "back"];

function Contents({ book, current, onPick }: { book: Book; current: string; onPick: () => void }) {
  const item = (active: boolean) =>
    `block border-l-2 py-1.5 pr-3 pl-4 text-sm leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
      active
        ? "border-primary font-medium text-primary"
        : "border-transparent text-foreground hover:border-border hover:text-primary"
    }`;
  return (
    <nav aria-label="Table of contents" className="px-4 py-6 font-sans">
      <p className="px-4 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        Contents
      </p>
      <ul className="mt-3">
        <li>
          <BookLink
            book={book.id}
            slug={COVER_SLUG}
            className={item(current === COVER_SLUG)}
            onClick={onPick}
            ariaCurrent={current === COVER_SLUG}
          >
            Cover
          </BookLink>
        </li>
      </ul>
      {groups.map((group) => (
        <div key={group} className="mt-6">
          <p className="px-4 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            {groupLabels[group]}
          </p>
          <ul className="mt-3">
            {book.sections
              .filter((section) => section.group === group)
              .map((section) => (
                <li key={section.slug}>
                  <BookLink
                    book={book.id}
                    slug={section.slug}
                    className={item(current === section.slug)}
                    onClick={onPick}
                    ariaCurrent={current === section.slug}
                  >
                    {section.navLabel}
                  </BookLink>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function BookShell({
  book,
  current,
  children,
}: {
  book: Book;
  current: string;
  children: ReactNode;
}) {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress(`${book.id}/${current}`);

  function toggle() {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setDesktopOpen((open) => !open);
    } else {
      setMobileOpen((open) => !open);
    }
  }

  useEffect(() => {
    if (!mobileOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <div data-book={book.id} className="min-h-screen bg-background">
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="fixed inset-x-0 top-0 z-50 h-0.5 print:hidden"
      >
        <div className="h-full bg-primary" style={{ width: `${progress * 100}%` }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-40 grid h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background px-3 font-sans sm:px-5 print:hidden">
        <button
          type="button"
          onClick={toggle}
          aria-label="Toggle contents"
          className="inline-flex size-9 items-center justify-center rounded-sm text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <PanelLeft className="size-5" aria-hidden />
        </button>
        <div className="flex min-w-0 items-baseline gap-2.5">
          <Link to="/" aria-label="All books" className="shrink-0 text-sm font-bold text-primary">
            {book.imprint}
          </Link>
          <Link
            to="/$book"
            params={{ book: book.id }}
            className="truncate text-sm font-semibold text-heading"
          >
            {book.title}
          </Link>
        </div>
        <Link
          to="/$book/print"
          params={{ book: book.id }}
          aria-label="Print / Export PDF"
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-sm px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Printer className="size-4" aria-hidden />
          <span className="hidden sm:inline">Print / Export PDF</span>
        </Link>
      </header>

      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close contents"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-14 z-20 bg-foreground/25 lg:hidden print:hidden"
        />
      ) : null}

      <aside
        data-testid="contents-panel"
        className={`fixed top-14 bottom-0 left-0 z-30 w-72 max-w-[85vw] overflow-y-auto border-r border-border bg-background transition-all duration-200 print:hidden ${
          mobileOpen
            ? "max-lg:visible max-lg:translate-x-0"
            : "max-lg:invisible max-lg:-translate-x-full"
        } ${desktopOpen ? "lg:visible lg:translate-x-0" : "lg:invisible lg:-translate-x-full"}`}
      >
        <Contents book={book} current={current} onPick={() => setMobileOpen(false)} />
      </aside>

      <main
        className={`pt-14 transition-[padding] duration-200 print:p-0 ${desktopOpen ? "lg:pl-72" : ""}`}
      >
        {children}
      </main>
    </div>
  );
}
