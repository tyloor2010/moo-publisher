import { code, dont, h2, h3, note, p, rule, table, ul, type Section } from "../types";

export const ch2: Section = {
  slug: "stack-and-tools",
  group: "chapters",
  kicker: "Chapter 2",
  title: "The Right Stack & Tools",
  navLabel: "2. The Right Stack & Tools",
  lede: "Choose tools by the kind of control you need, and a stack by how much of it the model has already seen.",
  plain: false,
  blocks: [
    h2("Three families of tools"),
    p(
      "There are dozens of products and they change monthly. The categories don't. Learn the three and you can place any new tool in ten seconds.",
    ),
    h3("Browser builders"),
    p(
      "**Lovable, v0, Bolt, Replit Agent.** You type a description in a browser tab and get a running app with a live preview. No local setup. Hosting, a database and sign-in are usually a click away.",
    ),
    p(
      "Use them when the interface is the question: an MVP, a dashboard, a client demo, the first version of anything. You see every change the moment it lands, which makes them the fastest route from idea to something you can click.",
    ),
    p(
      "Where they strain: large existing codebases, unusual build setups, and work where you need to step through code line by line. Most can sync to GitHub, so you're not locked in. Turn that on the first day.",
    ),
    h3("AI-native editors"),
    p(
      "**Cursor, Windsurf.** A code editor with the agent built in. The project lives on your machine. You see every file and every diff, and you approve changes piece by piece.",
    ),
    p(
      "Use them when you need file-level control: tracing a bug through four files, reviewing exactly what changed, working in a codebase that already exists. The agent proposes; you read the diff.",
    ),
    p(
      "The cost is setup and attention. You need a working local environment, and the diff view only helps if you read it.",
    ),
    h3("Terminal agents"),
    p(
      "**Claude Code** and similar command-line agents. The agent runs in your terminal with access to the shell. It reads files, edits many at once, runs your tests, reads the failures and tries again.",
    ),
    p(
      "Use them for work that spans the project: renaming a concept across forty files, moving to a new library version, adding tests to untested code, turning a messy history into sane commits. Anything where “run the command and read the output” is part of the loop.",
    ),
    p(
      "The cost: no visual preview, and an agent with shell access can do damage quickly. Work on a branch. Review before you merge.",
    ),

    h2("When to use what"),
    table(
      ["You need to…", "Reach for", "Why"],
      [
        [
          "See an idea working today",
          "Browser builder",
          "No setup, live preview, hosting included",
        ],
        [
          "Iterate on layout and copy with a non-technical partner",
          "Browser builder",
          "They can watch the preview and react",
        ],
        [
          "Find out why one specific thing is broken",
          "AI-native editor",
          "You can read the files and the diff",
        ],
        [
          "Work inside an existing repository",
          "Editor or terminal agent",
          "Both operate on your real files",
        ],
        ["Change the same thing in many files", "Terminal agent", "It edits, runs checks, repeats"],
        ["Add tests and make them pass", "Terminal agent", "It can run the test command itself"],
        ["Tidy commits before a release", "Terminal agent", "Git is a shell tool"],
      ],
    ),
    p(
      "These aren't exclusive. A common, sane path: start in a browser builder, connect GitHub on day one, and open the same repository in an editor or a terminal agent when a problem needs closer inspection.",
    ),
    rule(
      "One driver at a time. Two agents editing the same branch from two tools will overwrite each other. Finish in one, commit, then switch.",
    ),
    dont(
      "Don't switch tools because you're stuck. A bug caused by a vague request follows you to the next tool. Fix the request first (Chapter 5).",
    ),

    h2("Pick a boring stack"),
    p(
      "Models write their best code for the stacks with the most public code. That isn't taste. It's how they were trained.",
    ),
    p("The default that works:"),
    ul(
      "**React** for the interface. The most-written UI library there is.",
      "**TypeScript** instead of plain JavaScript. The type checker catches the agent's mistakes before you do.",
      "**Tailwind CSS** for styling. Styles sit next to the markup, so the agent edits one place instead of hunting through stylesheets.",
      "**PostgreSQL**, usually through **Supabase**, for data, sign-in and file storage. SQL is decades old and the model knows it cold.",
    ),
    p(
      "With this stack you get three checks for free: the type checker, the build, and a database that rejects bad data. Each is a place where a wrong guess gets caught by a machine instead of by a customer.",
    ),

    h2("What goes wrong on exotic stacks"),
    p("Pick a framework released four months ago and you will meet all of these:"),
    ul(
      "**Hallucinated packages.** The agent imports a library that doesn't exist, with a name that sounds right. Worse: attackers register those plausible names and fill them with malware.",
      "**Outdated APIs.** The agent writes version 2 syntax for a version 4 library, because most of what it has seen is version 2.",
      "**Mixed idioms.** Half the file follows one framework's conventions, half follows a similar-looking one.",
      "**Confident dead ends.** There is no known answer, so the agent invents one and defends it.",
    ),
    note(
      "Before installing a package the agent suggested, look it up on the registry. Check that it exists, that it has real download numbers, and that the repository link goes somewhere. Thirty seconds. It's the cheapest security check you will ever run.",
    ),
    p(
      "If you have a real reason to use something unusual, compensate: paste the relevant documentation into the prompt, pin the version, and state the version in your project spec.",
    ),

    h2("Write the stack down"),
    p(
      "The agent starts every session knowing nothing about your project. If you don't tell it the stack, it picks one, and possibly a different one from yesterday.",
    ),
    p("Put this in your project spec file on day one. Chapter 4 covers the file itself."),
    code(
      "Stack section of a project spec",
      `## Stack
- React + TypeScript (strict). No plain .js files.
- Tailwind CSS. No CSS-in-JS, no inline style objects.
- Supabase: PostgreSQL, Auth, Storage.
- Row-Level Security on every table.
- Forms: react-hook-form + zod.
- Do not add a dependency without asking first.
- Do not swap any of the above for an alternative.`,
    ),
    p(
      "Those last two lines save more projects than any clever prompt. Left alone, an agent solving a date-formatting problem will add a library, and solving the next one will add a different library.",
    ),

    h2("The short version"),
    ul(
      "Browser builder to start. Editor to inspect. Terminal agent to change many things.",
      "Connect version control on day one, whatever the tool.",
      "Boring, popular stack. Write it down. Forbid silent substitutions.",
      "Check that every new package exists before it's installed.",
    ),
  ],
};
