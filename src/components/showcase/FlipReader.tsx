import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import type { PageFlip } from "page-flip";
import type { PDFDocumentProxy } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { CatalogueTitle } from "@/content/catalogue";

export default function FlipReader({ title }: { title: CatalogueTitle }) {
  const host = useRef<HTMLDivElement>(null);
  const flip = useRef<PageFlip | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [jump, setJump] = useState("1");
  const [landscape, setLandscape] = useState(false);
  // Which way a lone cover slides so it sits in the middle instead of beside an empty half.
  const [shift, setShift] = useState<"none" | "left" | "right">("none");
  // Bumped when the window changes size, so the book is laid out again to fit it.
  const [layout, setLayout] = useState(0);
  const pageIndex = useRef(0);

  useEffect(() => {
    pageIndex.current = 0;
    setPage(1);
    setJump("1");
  }, [title]);

  useEffect(() => {
    let timer: number | undefined;
    let last = { width: window.innerWidth, height: window.innerHeight };
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        // A phone's address bar sliding away changes the height a little; that is not a new layout.
        const changed =
          window.innerWidth !== last.width || Math.abs(window.innerHeight - last.height) > 120;
        if (!changed) return;
        last = { width: window.innerWidth, height: window.innerHeight };
        setLayout((value) => value + 1);
      }, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    let pdf: PDFDocumentProxy | undefined;
    let cancelLoad: (() => void) | undefined;
    const images = new Map<number, string>();
    const pending = new Set<number>();
    const start = pageIndex.current;
    let current = start;
    let queue = Promise.resolve();
    const root = document.createElement("div");
    host.current?.appendChild(root);
    setReady(false);
    setShift("none");

    async function open() {
      const [pdfjs, library] = await Promise.all([import("pdfjs-dist"), import("page-flip")]);
      if (disposed) return;
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
      const task = pdfjs.getDocument({ url: title.pdf.url });
      cancelLoad = () => {
        void task.destroy();
      };
      pdf = await task.promise;
      if (disposed) return;
      setTotal(pdf.numPages);
      const first = await pdf.getPage(1);
      const viewport = first.getViewport({ scale: 1 });
      const ratio = viewport.height / viewport.width;
      // Fit the book inside the window in both directions, so no page is ever cut off.
      const stageWidth = host.current?.clientWidth ?? window.innerWidth - 48;
      const stageHeight = Math.max(220, Math.min(1000, window.innerHeight - 250));
      const spread = stageWidth >= 640;
      const pageWidth = Math.floor(
        Math.min(650, spread ? stageWidth / 2 : stageWidth, stageHeight / ratio),
      );
      const pageHeight = Math.floor(pageWidth * ratio);
      root.style.width = `${spread ? pageWidth * 2 : pageWidth}px`;
      const nodes = Array.from({ length: pdf.numPages }, (_, index) => {
        const node = document.createElement("div");
        node.className = "flip-paper";
        node.setAttribute("aria-label", `Page ${index + 1}`);
        const placeholder = document.createElement("span");
        placeholder.textContent = `Loading page ${index + 1}…`;
        node.appendChild(placeholder);
        root.appendChild(node);
        return node;
      });

      async function renderPage(index: number) {
        if (disposed || !pdf || images.has(index) || Math.abs(index - current) > 4) return;
        const node = nodes[index];
        if (!node) return;
        const pdfPage = await pdf.getPage(index + 1);
        if (disposed) return;
        const original = pdfPage.getViewport({ scale: 1 });
        const scaled = pdfPage.getViewport({
          scale: Math.min(2, (Math.max(pageWidth, 300) * 1.7) / original.width),
        });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(scaled.width);
        canvas.height = Math.ceil(scaled.height);
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas unavailable");
        await pdfPage.render({ canvas, canvasContext: context, viewport: scaled }).promise;
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/webp", 0.92),
        );
        canvas.width = canvas.height = 0;
        pdfPage.cleanup();
        if (disposed || !blob || Math.abs(index - current) > 4) return;
        const url = URL.createObjectURL(blob);
        images.set(index, url);
        const image = document.createElement("img");
        image.src = url;
        image.alt = `${title.title}, page ${index + 1}`;
        image.width = Math.ceil(scaled.width);
        image.height = Math.ceil(scaled.height);
        image.draggable = false;
        await image.decode();
        if (!disposed) node.replaceChildren(image);
      }

      function nearby(index: number) {
        current = index;
        // Retain only the current spread and its neighbours, even for 700-page books.
        for (const [number, url] of images) {
          if (Math.abs(number - current) > 4) {
            URL.revokeObjectURL(url);
            images.delete(number);
            const placeholder = document.createElement("span");
            placeholder.textContent = `Loading page ${number + 1}…`;
            nodes[number]?.replaceChildren(placeholder);
          }
        }
        for (const offset of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
          const number = index + offset;
          if (number < 0 || number >= nodes.length || pending.has(number) || images.has(number))
            continue;
          pending.add(number);
          queue = queue
            .then(() => renderPage(number))
            .catch(() => {
              if (!disposed) setError(true);
            })
            .finally(() => pending.delete(number));
        }
      }

      const settle = (index: number) => {
        if (!spread) setShift("none");
        else if (index === 0) setShift("left");
        else if (index === nodes.length - 1 && nodes.length % 2 === 0) setShift("right");
        else setShift("none");
      };

      await renderPage(start);
      if (disposed) return;
      const book = new library.PageFlip(root, {
        width: pageWidth,
        height: pageHeight,
        size: "fixed",
        startPage: start,
        showCover: true,
        usePortrait: true,
        autoSize: false,
        flippingTime: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 750,
        maxShadowOpacity: 0.25,
        mobileScrollSupport: false,
      });
      flip.current = book;
      book.on("flip", (event) => {
        if (disposed || typeof event.data !== "number") return;
        pageIndex.current = event.data;
        setPage(event.data + 1);
        setJump(String(event.data + 1));
        nearby(event.data);
        settle(event.data);
      });
      book.on("changeState", (event) => {
        if (disposed) return;
        if (event.data === "flipping" || event.data === "user_fold") setShift("none");
        else if (event.data === "read") settle(pageIndex.current);
      });
      book.loadFromHTML(nodes);
      setLandscape(book.getOrientation() === "landscape");
      settle(start);
      book.on("changeOrientation", (event) => {
        if (!disposed) setLandscape(event.data === "landscape");
      });
      nearby(start);
      setReady(true);
    }
    void open().catch(() => {
      if (!disposed) setError(true);
    });
    return () => {
      disposed = true;
      flip.current?.destroy();
      flip.current = null;
      root.remove();
      cancelLoad?.();
      for (const url of images.values()) URL.revokeObjectURL(url);
    };
  }, [title, layout]);

  const buttonClass =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-heading hover:bg-accent disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-primary";
  const lastVisible = landscape && page > 1 ? Math.min(total, page + 1) : page;
  const pageLabel =
    lastVisible > page ? `Pages ${page}–${lastVisible} of ${total}` : `Page ${page} of ${total}`;
  return (
    <div
      className="flip-reader"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLInputElement) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          flip.current?.flipNext();
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          flip.current?.flipPrev();
        }
      }}
    >
      {error && (
        <p role="alert" className="text-center text-destructive">
          This preview could not load. You can still download the original PDF below.
        </p>
      )}
      {!ready && !error && (
        <p role="status" className="text-center text-muted-foreground">
          Opening book…
        </p>
      )}
      <div
        ref={host}
        className="flip-stage"
        data-shift={shift}
        data-layout={layout}
        aria-label="Book pages"
      />
      <div className="flip-toolbar">
        <button
          aria-label="Previous page"
          className={buttonClass}
          disabled={!ready || page === 1}
          onClick={() => flip.current?.flipPrev()}
        >
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <p role="status" aria-live="polite" className="text-sm tabular-nums">
          {ready ? pageLabel : "Loading…"}
        </p>
        <button
          aria-label="Next page"
          className={buttonClass}
          disabled={!ready || lastVisible >= total}
          onClick={() => flip.current?.flipNext()}
        >
          <ArrowRight className="size-4" aria-hidden />
        </button>
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const requested = Number(jump);
            if (Number.isInteger(requested) && requested >= 1 && requested <= total)
              flip.current?.turnToPage(requested - 1);
          }}
        >
          <input
            aria-label="Page number"
            type="number"
            min={1}
            max={total || 1}
            value={jump}
            onChange={(event) => setJump(event.target.value)}
            className="w-16 rounded-md border border-border bg-background px-2 py-1 text-sm"
          />
          <button type="submit" disabled={!ready} className="text-sm font-medium text-primary">
            Go
          </button>
        </form>
        <a
          href={title.pdf.url}
          download={title.pdf.filename}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
        >
          <Download className="size-4" aria-hidden /> Download PDF
        </a>
      </div>
    </div>
  );
}
