import { createFileRoute } from "@tanstack/react-router";

import { CoverBoard, SiteFrame } from "@/components/showcase/Showcase";
import { catalogue } from "@/content/catalogue";

const title = "Moo: Books & Research";
const description =
  "Books and technical research published by Moo. Browse the covers, read online or download the PDF.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <h1 className="sr-only">Moo books and research</h1>
      <CoverBoard titles={catalogue} eager={4} />
    </SiteFrame>
  );
}
