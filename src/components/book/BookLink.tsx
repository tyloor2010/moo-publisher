import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { COVER_SLUG } from "@/content";

type Props = {
  slug: string;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: boolean;
  children: ReactNode;
};

/** Link to a stop in the book: the cover ("") or a section address. */
export function BookLink({ slug, className, onClick, ariaCurrent, children }: Props) {
  const shared = {
    ...(className ? { className } : {}),
    ...(onClick ? { onClick } : {}),
    ...(ariaCurrent ? { "aria-current": "page" as const } : {}),
  };
  if (slug === COVER_SLUG) {
    return (
      <Link to="/" {...shared}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/$slug" params={{ slug }} {...shared}>
      {children}
    </Link>
  );
}
