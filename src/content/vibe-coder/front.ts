import { p, small, type Section } from "../types";

export const titlePage: Section = {
  slug: "title-page",
  group: "front",
  kicker: "",
  title: "Title Page",
  navLabel: "Title Page",
  lede: "",
  plain: true,
  blocks: [{ t: "titlepage" }],
};

export const copyright: Section = {
  slug: "copyright",
  group: "front",
  kicker: "Colophon",
  title: "Copyright",
  navLabel: "Copyright",
  lede: "",
  plain: false,
  blocks: [
    small("**Vibe Coder: A Practical Guide to Vibe Coding**"),
    small("by Mohamed Nasser"),
    small("Copyright © 2026 Mohamed Nasser. All rights reserved."),
    small("Published by Moo®."),
    small("First edition, 2026."),
    small(
      "No part of this publication may be reproduced, stored or transmitted in any form or by any means without the prior written permission of the publisher, except for brief quotations used in reviews.",
    ),
    small(
      "Lovable, v0, Bolt, Replit, Cursor, Windsurf, Claude Code, Supabase, Stripe, React, TypeScript, Tailwind CSS, PostgreSQL and other product names mentioned in this book are trademarks of their respective owners. They are named for identification only; no endorsement or affiliation is implied.",
    ),
    small(
      "The prompts, commands and code in this book are offered as practical guidance. Tools change quickly. Test everything in your own project before relying on it; the author and publisher accept no liability for loss or damage arising from its use.",
    ),
    small("Cover and interior design: Moo®."),
    small("Set in Figtree, Source Serif 4 and JetBrains Mono."),
  ],
};

export const preface: Section = {
  slug: "preface",
  group: "front",
  kicker: "Preface",
  title: "Why This Book Exists",
  navLabel: "Preface",
  lede: "",
  plain: false,
  blocks: [
    p("Programming didn't disappear. The typing did."),
    p(
      "An agent can now produce in four minutes what used to take an afternoon: a form, a table, a sign-in flow, a database schema. That part is real, and pretending otherwise wastes your time.",
    ),
    p(
      "What didn't change is everything around the typing. Someone still has to decide what the software should do. Someone still has to notice when it doesn't. Someone still has to keep the thing standing after the fortieth change.",
    ),
    p(
      "That someone is you. The bottleneck moved from writing syntax to two older skills: **specifying clearly** and **verifying ruthlessly**.",
    ),
    p(
      "Most people who try vibe coding get a thrilling first weekend and a miserable third week. The demo works. Then a small change breaks login, the fix breaks checkout, and the codebase turns into something nobody, human or model, can reason about.",
    ),
    p(
      "This book is about not ending up there. It is short on purpose. Six chapters: what vibe coding is, which tools to use, how to prompt, how to keep the codebase intact, how to get out of a debugging loop, and how to ship without leaking your users' data.",
    ),
    p(
      "Every chapter is built around failures you will meet: invented packages, context that rots, regressions nobody announced, state spread across twelve files. For each one there is a specific habit that prevents it.",
    ),
    p(
      "You don't need a computer science degree to use this. You need to be willing to read what the agent wrote, say precisely what you want, and check the result before believing it.",
    ),
    p("Read it once straight through. Then keep the cheat sheet at the back open while you build."),
    small("Mohamed Nasser"),
  ],
};
