import { Fragment, type ReactNode } from "react";

import type { Block, Book, CalloutKind } from "@/content";

import { CopyButton } from "./CopyButton";

/** Renders **bold** and `code` inside a line of book text. */
function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-heading">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.85em] break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

const calloutStyle: Record<CalloutKind, { label: string; box: string; tag: string }> = {
  rule: { label: "Rule of Thumb", box: "border-heading bg-background", tag: "text-heading" },
  dont: { label: "Don't Do This", box: "border-primary bg-primary/5", tag: "text-primary" },
  note: { label: "Field Note", box: "border-border bg-muted", tag: "text-muted-foreground" },
};

function Callout({ kind, text }: { kind: CalloutKind; text: string }) {
  const style = calloutStyle[kind];
  return (
    <aside className={`avoid-break my-8 border-l-2 py-4 pr-5 pl-5 ${style.box}`}>
      <p className={`font-sans text-xs font-semibold tracking-[0.14em] uppercase ${style.tag}`}>
        {style.label}
      </p>
      <p className="mt-2">
        <Inline text={text} />
      </p>
    </aside>
  );
}

function CodeBlock({ label, text }: { label: string; text: string }) {
  return (
    <figure className="avoid-break my-7 min-w-0 border border-border">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-4 py-1.5">
        <span className="min-w-0 truncate font-sans text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <CopyButton text={text} label={label} />
      </figcaption>
      <pre className="bg-muted px-4 py-4 font-mono text-[0.8rem] leading-relaxed break-words whitespace-pre-wrap text-foreground">
        {text}
      </pre>
    </figure>
  );
}

function PromptCard({
  tone,
  title,
  text,
  noteText,
}: {
  tone: "bad" | "good";
  title: string;
  text: string;
  noteText: string;
}) {
  const bad = tone === "bad";
  return (
    <div
      className={`avoid-break flex min-w-0 flex-col border ${bad ? "border-primary/40" : "border-good/40"}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-inherit px-4 py-1.5">
        <span
          className={`font-sans text-xs font-semibold tracking-[0.14em] uppercase ${bad ? "text-primary" : "text-good"}`}
        >
          {title}
        </span>
        <CopyButton text={text} label={title} />
      </div>
      <pre className="grow px-4 py-4 font-mono text-[0.8rem] leading-relaxed break-words whitespace-pre-wrap text-foreground">
        {text}
      </pre>
      <p className="border-t border-inherit px-4 py-3 font-sans text-sm leading-snug text-muted-foreground">
        <Inline text={noteText} />
      </p>
    </div>
  );
}

function TitlePage({ book }: { book: Book }) {
  return (
    <div className="flex min-h-[70vh] flex-col justify-center py-10 font-sans">
      <p className="text-lg font-bold text-primary">{book.imprint}</p>
      <h1 className="mt-16 text-6xl leading-none font-semibold tracking-tight text-heading sm:text-7xl">
        {book.titleLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="mt-5 text-xl text-primary sm:text-2xl">{book.subtitle}</p>
      <p className="mt-24 text-lg font-medium text-heading">{book.author}</p>
    </div>
  );
}

export function BlockView({ block, book }: { block: Block; book: Book }) {
  switch (block.t) {
    case "p":
      return (
        <p className="my-5">
          <Inline text={block.text} />
        </p>
      );
    case "h2":
      return (
        <h2 className="mt-14 mb-4 font-sans text-2xl leading-tight font-semibold tracking-tight text-heading break-after-avoid">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-9 mb-2 font-sans text-lg font-semibold text-heading break-after-avoid">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="my-5 list-disc space-y-2 pl-5 marker:text-primary">
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="my-5 list-decimal space-y-2 pl-6 marker:font-sans marker:text-sm marker:font-semibold marker:text-primary">
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ol>
      );
    case "check":
      return (
        <ul className="my-5 space-y-2.5">
          {block.items.map((item, index) => (
            <li key={index} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span aria-hidden className="mt-[0.45em] size-3.5 shrink-0 border border-heading" />
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return <Callout kind={block.kind} text={block.text} />;
    case "compare":
      return (
        <div className="compare my-8 grid gap-4 md:grid-cols-2 lg:-mx-10 xl:-mx-20 print:mx-0 print:grid-cols-2">
          <PromptCard tone="bad" title={block.badLabel} text={block.bad} noteText={block.badNote} />
          <PromptCard
            tone="good"
            title={block.goodLabel}
            text={block.good}
            noteText={block.goodNote}
          />
        </div>
      );
    case "code":
      return <CodeBlock label={block.label} text={block.text} />;
    case "table":
      return (
        <div className="my-8 overflow-x-auto">
          <table className="w-full border-collapse text-left font-sans text-sm leading-snug">
            <thead>
              <tr className="border-b-2 border-heading">
                {block.head.map((cell, index) => (
                  <th key={index} scope="col" className="py-2 pr-4 font-semibold text-heading">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border align-top">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`py-2.5 pr-4 ${cellIndex === 0 ? "font-medium text-heading" : ""}`}
                    >
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "small":
      return (
        <p className="my-3 font-sans text-sm leading-relaxed text-muted-foreground">
          <Inline text={block.text} />
        </p>
      );
    case "titlepage":
      return <TitlePage book={book} />;
  }
}
