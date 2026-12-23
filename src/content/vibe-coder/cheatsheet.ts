import { check, code, h2, p, table, type Section } from "../types";

export const cheatSheet: Section = {
  slug: "cheat-sheet",
  group: "back",
  kicker: "Back Matter",
  title: "The Vibe Coder's Cheat Sheet",
  navLabel: "Cheat Sheet",
  lede: "Keep this open while you build.",
  plain: false,
  blocks: [
    h2("Ten prompts worth saving"),
    code(
      "1. Plan first",
      `Before writing any code: list the files you will create or
change, with one sentence on each. Flag anything you're unsure
about. Wait for my go-ahead.`,
    ),
    code(
      "2. Diagnose only",
      `Don't change any code. Explain in plain words what causes this,
point to the exact file and lines, and say how confident you are.

Steps: [what I did]
Expected: [what should happen]
Actual: [what happened]
Error: [full console or network error text]`,
    ),
    code(
      "3. Narrow fix",
      `Fix only the cause you identified, in that file. Do not
refactor, rename or improve anything else. Show the diff first.`,
    ),
    code(
      "4. Add evidence",
      `Add console.log lines that print [value] right before
[the step that fails]. Change nothing else.`,
    ),
    code(
      "5. Explain this file",
      `Explain what [file] does in plain words, section by section.
Point out anything fragile or surprising. Don't change it.`,
    ),
    code(
      "6. Split a large file",
      `[file] is too large. Split it into smaller files by
responsibility. No behaviour change: same props, same output,
same function names. List the new files first and wait.`,
    ),
    code(
      "7. Pull the rule out of the screen",
      `Move the [pricing / permission / eligibility] logic out of
[component] into a plain function in src/lib with no interface
code. The component calls the function. Behaviour stays the same.`,
    ),
    code(
      "8. Health check",
      `Don't change anything. Report: the five largest files, any
duplicated logic, any use of "any" or @ts-ignore, and any
dependency that nothing imports.`,
    ),
    code(
      "9. Security sweep",
      `Don't change anything. List: secret keys used in client code;
tables without Row-Level Security or with a policy that allows
everyone; server code that trusts a price, total or user ID sent
by the browser; inputs with no server-side validation.`,
    ),
    code(
      "10. Handoff summary",
      `Summarise this session for a fresh chat: what we built, what
is committed, what is still broken (exact errors), what we ruled
out, and the next step. Under 15 lines.`,
    ),

    h2("Tool decision matrix"),
    table(
      ["Situation", "Browser builder", "AI-native editor", "Terminal agent"],
      [
        ["New idea, clickable today", "Best", "Good", "Slow start"],
        ["Layout and copy iteration", "Best", "Good", "Weak"],
        ["One stubborn bug", "Good", "Best", "Good"],
        ["Existing large repository", "Limited", "Best", "Best"],
        ["Same change in many files", "Good", "Good", "Best"],
        ["Writing and running tests", "Good", "Good", "Best"],
        ["Cleaning up Git history", "Limited", "Good", "Best"],
      ],
    ),

    h2("Before every prompt"),
    check(
      "Is this one change, not three?",
      "Did I commit a save point?",
      "Does the prompt have context, constraint, output and verification?",
      "Do I know exactly what I'll click to check it?",
    ),

    h2("Pre-ship checklist"),
    check(
      "No secret keys in browser code; any leaked key has been rotated.",
      "Row-Level Security is on for every table, with no allow-everyone policies.",
      "A second account cannot read or edit the first account's data.",
      "Protected pages redirect when opened signed out.",
      "Every input is validated on the server.",
      "Prices, totals and user IDs are never taken from the browser.",
      "Works at 390px wide with no sideways scrolling.",
      "Submit buttons can't be double-fired.",
      "Loading, empty and error states exist.",
      "Zero type errors and zero red console errors.",
      "Backup, rollback and error tracking are in place.",
    ),

    h2("When you're stuck"),
    p(
      "Three failed fixes: stop. Revert with `git reset --hard HEAD`. Reproduce it yourself. Start a fresh session with the exact error and what you've already ruled out.",
    ),
  ],
};
