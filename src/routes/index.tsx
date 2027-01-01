import { createFileRoute } from "@tanstack/react-router";

import { CoverBoard, SiteFrame } from "@/components/showcase/Showcase";
import { catalogue } from "@/content/catalogue";

const title = "Moo — Books & Research by Mohamed Nasser";
const description =
  "Explore books and research by Mohamed Nasser, published by Moo. Browse software, AI, robotics and writing titles, preview the pages and download the PDFs.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <h1 className="sr-only">Moo books and research</h1>
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Books &amp; research by Mohamed Nasser, published by Moo. Explore software, AI, robotics and
        writing — preview the pages or download a PDF.
      </p>
      <CoverBoard titles={catalogue} eager={4} />
    </SiteFrame>
  );
}
