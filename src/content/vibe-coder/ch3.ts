import { code, compare, dont, h2, note, ol, p, rule, ul, type Section } from "../types";

export const ch3: Section = {
  slug: "prompt-like-an-engineer",
  group: "chapters",
  kicker: "Chapter 3",
  title: "How to Prompt Like an Engineer",
  navLabel: "3. How to Prompt Like an Engineer",
  lede: "A prompt is a work order. Write it as if someone else has to carry it out without calling you.",
  plain: false,
  blocks: [
    h2("The four parts"),
    p(
      "Every prompt that works on the first try has the same four parts. Miss one and the agent fills the gap with a guess.",
    ),
    ol(
      "**Context.** Where this lives and what already exists. Which page, which table, which file.",
      "**Constraint.** What must not change, and which rules to follow.",
      "**Output.** What done looks like, described as behaviour a user can see.",
      "**Verification.** How both of you will know it worked.",
    ),
    p(
      "You won't always write four labelled paragraphs. But if you can't state one of the four in your head, you're not ready to send the prompt.",
    ),
    code(
      "Prompt skeleton",
      `Context: [page, feature, files involved; what exists today]
Constraint: [what must stay untouched; rules to follow]
Output: [the visible behaviour when this is done]
Verify: [how to check it: steps to click, a test, a query]`,
    ),

    h2("Context"),
    p("The agent can read your files. It can't read your mind about which ones matter."),
    p(
      "Name the page. Name the table. If a similar feature is already built, point at it: “follow the pattern used on the Students page.” One existing example is worth three paragraphs of description.",
    ),
    p(
      "Give it the facts it can't infer: who uses this, what the business rule is, what went wrong last time.",
    ),

    h2("Constraint"),
    p("Constraints are where most prompts are empty, and where most damage comes from."),
    p(
      "An agent asked to “fix the header” feels free to restructure the layout, rename a component and update a dependency along the way. Each might be reasonable. Together they're a diff you can't review.",
    ),
    p("Say what's off limits:"),
    ul(
      "“Only touch the checkout page.”",
      "“Don't change the database schema.”",
      "“Don't add dependencies.”",
      "“Keep the existing function names and props.”",
    ),

    h2("Output"),
    p(
      "Describe behaviour, not implementation. “Add a useEffect that…” tells the agent how. “When the list is empty, show ‘No sessions yet’ and a button to add one” tells it what, and you can check it with your eyes.",
    ),
    p(
      "Include the unhappy paths. What shows while loading? What if the request fails? What if the list has 2,000 rows? If you don't say, you get the happy path only.",
    ),

    h2("Verification"),
    p(
      "End the prompt with how success is checked. Two things happen: the agent builds toward a test instead of toward “looks plausible,” and you know exactly what to click afterwards.",
    ),
    rule("If you can't say how you'd check it, the request is too vague to send."),

    h2("Vague versus sharp"),
    compare({
      bad: "Add a login page.",
      badNote:
        "No method, no destination after login, no error behaviour. The agent picks all three, and may create its own users table next to the one your auth provider already manages.",
      good: `Context: The app uses Supabase Auth. There is no sign-in screen yet; /dashboard is currently public.

Constraint: Email + password only. Don't create a users table; use the built-in auth users. Don't touch the dashboard's contents.

Output: A /login page with email and password fields. Wrong credentials show "Email or password is incorrect" under the form. On success, go to /dashboard. Visiting /dashboard while signed out redirects to /login.

Verify: Give me the steps to test sign-in, a wrong password, and the signed-out redirect.`,
      goodNote:
        "Every decision the agent would have guessed is stated. The result can be checked in three clicks.",
    }),
    compare({
      bad: "The table is slow, fix it.",
      badNote:
        "Which table? Slow to load, to scroll, to filter? The agent will optimise something, usually by sprinkling caching everywhere and changing nothing that matters.",
      good: `Context: The Orders page loads all ~8,000 orders at once and renders every row. First load takes about 6 seconds.

Constraint: Keep the columns and the existing filters. No new dependencies.

Output: Load 50 orders per page from the database, with next and previous controls. Filters apply on the server, not in the browser.

Verify: Show me the query being run and confirm it limits the rows. I'll check that first load is under a second.`,
      goodNote:
        "It states the measured problem, the cause and the acceptable fix. No room for decorative optimisation.",
    }),
    compare({
      bad: "Make it look better.",
      badNote:
        "Guarantees a redesign you didn't ask for: new colours, new spacing, sometimes a new layout. And you can't say whether it succeeded.",
      good: `Context: The pricing page at phone width (390px).

Constraint: Don't change copy, colours or the desktop layout.

Output: The three plan cards stack vertically with 16px between them. The price is the largest text on each card. No horizontal scrolling.

Verify: Tell me what changed and in which file. I'll check at 390px and 1280px.`,
      goodNote: "“Better” is replaced by three statements that are either true or false.",
    }),

    h2("Slice vertically"),
    p(
      "The mega-prompt, “build a tutoring platform with courses, payments, attendance and an admin panel,” fails in a predictable way. You get thirty files of shallow scaffolding. Every feature half exists. Nothing is finished enough to test, so nothing is tested, and errors stack on errors.",
    ),
    p(
      "Build in **vertical slices** instead. A slice is one thin feature that works end to end: screen, logic, data, and the check that it works.",
    ),
    p("For the tutoring platform:"),
    ol(
      "A teacher can create a course with a title. It's saved and appears in a list.",
      "A teacher can add a dated session to a course.",
      "A student can sign in and see the courses they're enrolled in.",
      "A teacher can mark attendance for a session.",
      "A student can see their own attendance record.",
    ),
    p(
      "Each slice is small enough to verify in a minute and commit. If slice 4 goes wrong, you revert slice 4, not the project.",
    ),
    dont(
      "Don't slice horizontally: “first all the tables, then all the server code, then all the screens.” Nothing works until the very end, which is when you find out the tables were wrong.",
    ),

    h2("Ask for a plan first"),
    p("For anything bigger than a small fix, split the request in two:"),
    code(
      "Plan before code",
      `Before writing any code: list the files you will create or
change, with one sentence on what changes in each. Flag anything
you're unsure about. Wait for my go-ahead.`,
    ),
    p(
      "Reading a ten-line plan takes thirty seconds. It's where you catch “I'll also refactor the auth module” before it happens instead of after.",
    ),
    p("If the plan touches more than five or six files, the slice is too big. Cut it."),

    h2("Give examples, not adjectives"),
    p(
      "“Clean,” “modern,” “simple” and “robust” mean nothing to a model beyond “the average of everything.” Replace adjectives with examples or numbers.",
    ),
    ul(
      "Not “a clean table.” Instead: “same row height and borders as the Students table.”",
      "Not “handle errors properly.” Instead: “on a failed save, keep the form values and show the server's message above the submit button.”",
      "Not “fast.” Instead: “under one second for 5,000 rows.”",
    ),

    h2("One prompt, one change"),
    p("If your prompt contains the word “also,” it's probably two prompts."),
    p(
      "Send the first. Check it. Commit. Send the second. It feels slower. It's faster by the end of the day, because you never have to work out which of three simultaneous changes broke the page.",
    ),
    note(
      "A good test of a prompt: could a contractor who has never seen the project do the task from this text alone, and could you check their work without asking them anything? If yes, send it.",
    ),
  ],
};
