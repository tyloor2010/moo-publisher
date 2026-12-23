import { ArrowLeft, ArrowRight } from "lucide-react";

import { labelFor, neighbours } from "@/content";

import { BookLink } from "./BookLink";

const cell =
  "group flex min-w-0 flex-col gap-1 border border-border px-4 py-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary";

export function ChapterNav({ slug }: { slug: string }) {
  const { prev, next } = neighbours(slug);
  return (
    <nav
      aria-label="Chapter navigation"
      className="mx-auto grid w-full max-w-[68ch] gap-3 px-5 pb-20 font-sans sm:grid-cols-2 sm:px-8 print:hidden"
    >
      {prev !== undefined ? (
        <BookLink slug={prev} className={cell}>
          <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-muted-foreground uppercase">
            <ArrowLeft className="size-3.5" aria-hidden /> Previous
          </span>
          <span className="truncate font-medium text-heading group-hover:text-primary">
            {labelFor(prev)}
          </span>
        </BookLink>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next !== undefined ? (
        <BookLink slug={next} className={`${cell} sm:items-end sm:text-right`}>
          <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-muted-foreground uppercase">
            Next <ArrowRight className="size-3.5" aria-hidden />
          </span>
          <span className="max-w-full truncate font-medium text-heading group-hover:text-primary">
            {labelFor(next)}
          </span>
        </BookLink>
      ) : null}
    </nav>
  );
}
