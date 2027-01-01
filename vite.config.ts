import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { staticPages } from "./scripts/static-pages";

const staticSite = process.env["VITE_STATIC_SITE"] === "true";
const base = process.env["PAGES_BASE"] ?? "/moo-publisher/";

export default defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      ...(staticSite
        ? {
            pages: staticPages(process.cwd()).map((path) => ({ path })),
            prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
          }
        : {}),
    }),
    tailwindcss(),
    react(),
  ],
});
