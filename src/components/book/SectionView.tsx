import type { Book, Section } from "@/content";

import { BlockView } from "./Blocks";

/** One section of the book: heading, lede and its blocks. Used on screen and in print. */
export function SectionView({ book, section }: { book: Book; section: Section }) {
  return (
    <article className="reading mx-auto w-full max-w-[68ch] px-5 py-12 sm:px-8 sm:py-16">
      {section.plain ? null : (
        <header className="mb-10 border-b border-border pb-8">
          {section.kicker ? (
            <p className="font-sans text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {section.kicker}
            </p>
          ) : null}
          <h1 className="mt-3 font-sans text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-heading sm:text-5xl">
            {section.title}
          </h1>
          {section.lede ? (
            <p className="mt-5 font-sans text-lg leading-snug text-primary">{section.lede}</p>
          ) : null}
        </header>
      )}
      {section.blocks.map((block, index) => (
        <BlockView key={index} block={block} book={book} />
      ))}
    </article>
  );
}
