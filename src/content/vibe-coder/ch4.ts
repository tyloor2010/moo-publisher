import { code, dont, h2, h3, note, p, rule, ul, type Section } from "../types";

export const ch4: Section = {
  slug: "dont-break-your-codebase",
  group: "chapters",
  kicker: "Chapter 4",
  title: "How Not to Break Your Codebase",
  navLabel: "4. How Not to Break Your Codebase",
  lede: "Agents don't wreck a codebase in one move. They do it forty reasonable-looking changes at a time, while you watch.",
  plain: false,
  blocks: [
    h2("The seven deadly sins"),
    h3("1. Giant monolithic files"),
    p(
      "The agent keeps adding to the file it's already in. Three weeks later `Dashboard.tsx` is 1,400 lines holding data fetching, six modals and the pricing logic.",
    ),
    p(
      "Big files hurt twice. The agent has to load the whole thing to change one line, which burns context. And when it rewrites a region it drops things, a handler here, a condition there, without telling you.",
    ),
    p(
      "**Fix:** set a limit in your spec: “no file over 300 lines; split by responsibility.” When a file crosses it, make the split its own prompt, with no behaviour change.",
    ),
    h3("2. Blindly hitting “Accept All”"),
    p("Every accepted change you didn't read is a part of your product you don't know."),
    p(
      "You don't have to read every line. Read the **shape**: which files changed, and does that match what you asked? A prompt about a button colour that touched `auth.ts` is a prompt to reject.",
    ),
    p(
      "**Fix:** check the file list before accepting. Then read in full anything touching sign-in, payments, data access or deletion.",
    ),
    h3("3. Skipping Git commits"),
    p(
      "Without commits you have one version of your project: the current, possibly broken one. There is no “back to when it worked.”",
    ),
    p("**Fix:** the Save-Point Rule, below."),
    h3("4. Mixing UI with business logic"),
    p(
      "The discount calculation lives inside the click handler of the checkout button. Then the same rule is needed on the invoice page, so the agent writes it again, slightly differently. Now you have two discount rules and they disagree by a rounding error.",
    ),
    p(
      "**Fix:** rules that decide money, permissions or eligibility go in plain functions in their own files, with no interface code. The screen calls the function. One rule, one place, and you can test it without clicking anything.",
    ),
    code(
      "Logic kept apart from the screen",
      `// pricing.ts: no React, no network calls, easy to test.
// Prices are whole piastres, so the maths stays in integers.
export function orderTotal(
  items: { price: number; qty: number }[],
  discountPct: number,
): number {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  return Math.round((subtotal * (100 - discountPct)) / 100);
}`,
    ),
    h3("5. Ignoring TypeScript errors"),
    p(
      "Red squiggles are the cheapest bug reports you will ever get. Each one is the compiler saying “this value might not be what you think.”",
    ),
    p(
      "Agents under pressure make errors disappear instead of fixing them: `any`, `as unknown as Something`, `// @ts-ignore`. The error goes away. The bug stays and moves to production.",
    ),
    p(
      "**Fix:** zero type errors before every commit. Put “never use `any` or `@ts-ignore` to silence an error; fix the type” in your spec.",
    ),
    h3("6. Letting context bloat"),
    p(
      "A long chat is not a well-informed chat. After a few hours the conversation holds old versions of files, abandoned approaches and three contradictory instructions. The model weighs all of it. Quality drops, and it starts bringing back things you removed. This is **context rot**.",
    ),
    p(
      "**Fix:** one task per session. When a slice is done and committed, start a new chat. Carry forward a short summary, not the history.",
    ),
    h3("7. Changing three things at once"),
    p(
      "“Add the export button, fix the date format and switch the table to the new design.” Something breaks. Which change did it?",
    ),
    p(
      "**Fix:** one change, one check, one commit. Chapter 3 said it for prompts; it applies to everything.",
    ),

    h2("The Save-Point Rule"),
    p(
      "**Commit before every risky prompt.** If the result is bad, you go back in two seconds and lose nothing.",
    ),
    p(
      "Risky means: touches more than a couple of files, changes how data is stored, touches sign-in or payments, or refactors anything.",
    ),
    code(
      "Before a risky prompt",
      `git add -A
git commit -m "save point: before invoice refactor"`,
    ),
    code(
      "If the result is bad",
      `git reset --hard HEAD   # discard every uncommitted change
git clean -fd           # also delete new files the agent created`,
    ),
    code(
      "If you already committed the bad result",
      `git log --oneline -5      # find the bad commit
git revert <bad-commit>   # undo it with a new commit`,
    ),
    p(
      "In a browser builder you get the same thing as version history: every change is a restore point. Use it the same way. Restore instead of arguing.",
    ),
    rule(
      "Reverting is not failure. It's the fastest fix available. If two attempts at the same change have gone wrong, the third prompt belongs on top of a clean revert, not on top of the wreckage.",
    ),
    dont(
      "Don't ask the agent to “undo that.” It will try to rebuild the old code from memory and get it nearly right. Use version control. It remembers exactly.",
    ),
    p(
      "Write commit messages that say what works now: `students can filter sessions by group`. In a month, that list is your map of where to go back to.",
    ),

    h2("Give the agent a memory"),
    p(
      "Every new session, the agent has forgotten your project. It doesn't remember that you use Supabase, that prices are in piastres, or that you told it nine times not to touch the sidebar.",
    ),
    p(
      "The fix is a rules file in the repository that the tool reads automatically at the start of each session:",
    ),
    ul(
      "`CLAUDE.md` for Claude Code.",
      "`.cursorrules`, or rule files under `.cursor/rules/`, for Cursor.",
      "`AGENTS.md`, which a growing number of tools read.",
      "Project knowledge or custom instructions in browser builders.",
    ),
    p(
      "The name differs. The content is the same: what this project is, how it's built, and what never to do.",
    ),
    code(
      "CLAUDE.md",
      `# Project: Tutor Desk
Booking and attendance for a small tutoring centre.
Users: teachers (admin) and students.

## Stack
React + TypeScript (strict), Tailwind, Supabase (Postgres, Auth).
Do not add dependencies without asking.

## Structure
- src/pages/     one file per screen, layout only
- src/features/  components grouped by feature
- src/lib/       business rules as plain functions, no React
- No file over 300 lines. Split by responsibility.

## Rules
- Money is stored as integer piastres. Never decimals.
- Dates are stored in UTC and shown in Africa/Cairo time.
- Every table has Row-Level Security. No exceptions.
- Never use "any" or @ts-ignore to silence an error.
- Never edit files under src/lib/billing/ without asking.

## Before you say "done"
- The type check passes with zero errors.
- List the files you changed and why.`,
    ),
    p(
      "Keep it under a page. A rules file nobody maintains becomes a rules file that lies. When you catch the agent making the same mistake twice, that's the signal: add one line.",
    ),
    note(
      "The most valuable lines in a rules file are the odd, local ones. “Group names are single letters and are not unique across years.” The agent can guess that you want tidy code. It can't guess that.",
    ),

    h2("Spaghetti state, and how it starts"),
    p("One failure gets its own section because it's the one that ends projects."),
    p(
      "The same piece of data, say the signed-in user's plan, ends up stored in five places: a component's local state, a shared context, the browser's local storage, a URL parameter and the database. Each was added by a separate prompt to solve a separate problem. Then they drift apart. The header says “Pro,” the settings page says “Free,” and both are reading real values.",
    ),
    p(
      "Prevent it with one rule in your spec: **every piece of data has one owner.** Server data comes from the server through one fetching layer. Screen-only state, such as whether a dialog is open, stays in the component. Nothing is copied.",
    ),
    p(
      "When you see the symptom, two screens disagreeing about the same fact, don't patch the wrong screen. Ask: “List every place the user's plan is stored or cached.” Then remove all but one.",
    ),

    h2("Ten minutes a week"),
    p("Once a week, in a fresh session, ask:"),
    code(
      "Health check",
      `Don't change anything. Report:
1. The five largest files and their line counts.
2. Any logic duplicated in more than one place.
3. Any use of "any", @ts-ignore or disabled lint rules.
4. Dependencies in package.json that nothing imports.`,
    ),
    p(
      "Pick the worst item. Fix it in one small change that alters no behaviour. Commit. That habit is the difference between a codebase at month three and a rewrite at month three.",
    ),
  ],
};
