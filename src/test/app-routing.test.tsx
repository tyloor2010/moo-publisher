import { rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { getRouter } from "@/router";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches the project root under the GitHub Pages base path", () => {
    const router = getRouter();

    const matches = router.matchRoutes("/moo-publisher/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
