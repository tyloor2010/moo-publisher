import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { COVER_SLUG } from "@/content";

type Props = {
  book: string;
  slug: string;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: boolean;
  children: ReactNode;
};

/** Link to a stop in a book: its cover ("") or a section address. */
export function BookLink({ book, slug, className, onClick, ariaCurrent, children }: Props) {
  const shared = {
    ...(className ? { className } : {}),
    ...(onClick ? { onClick } : {}),
    ...(ariaCurrent ? { "aria-current": "page" as const } : {}),
  };
  if (slug === COVER_SLUG) {
    return (
      <Link to="/$book" params={{ book }} {...shared}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/$book/$slug" params={{ book, slug }} {...shared}>
      {children}
    </Link>
  );
}
