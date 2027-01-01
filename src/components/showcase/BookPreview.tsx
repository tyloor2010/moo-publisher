import { lazy, Suspense, useState } from "react";
import { BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CatalogueTitle } from "@/content/catalogue";

const FlipReader = lazy(() => import("./FlipReader"));

export function BookPreview({ title }: { title: CatalogueTitle }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <BookOpen className="size-4" aria-hidden /> Preview
        </button>
      </DialogTrigger>
      <DialogContent className="book-preview-dialog">
        <header className="pr-8">
          <DialogTitle className="text-heading">{title.title}</DialogTitle>
          <DialogDescription className="mt-2">
            Drag a page corner, swipe, or use the arrows to turn the pages.
          </DialogDescription>
        </header>
        {open && (
          <Suspense fallback={<p role="status">Opening book…</p>}>
            <FlipReader title={title} />
          </Suspense>
        )}
      </DialogContent>
    </Dialog>
  );
}
