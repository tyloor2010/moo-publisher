import { dont, h2, h3, note, ol, p, rule, table, ul, type Section } from "../types";

export const ch1: Section = {
  slug: "what-vibe-coding-is",
  group: "chapters",
  kicker: "Chapter 1",
  title: "What Vibe Coding Actually Is (and Isn't)",
  navLabel: "1. What Vibe Coding Actually Is",
  lede: "Directing an agent is a different job from writing code. It is still a job.",
  plain: false,
  blocks: [
    h2("From typing to directing"),
    p(
      "The old loop: think, type, run, fix. You held the whole program in your head and your fingers were the slow part.",
    ),
    p(
      "The new loop: describe, generate, read, verify. The agent types. You decide what gets typed and whether it stays.",
    ),
    p(
      "That is vibe coding in one sentence: **you state intent in plain language, an AI agent writes the code, and you steer by results.**",
    ),
    p(
      "The name comes from how it feels. You stop staring at semicolons and work at the level of “the signup form should reject duplicate emails.” When it goes well, it's like having a fast junior engineer who never gets tired.",
    ),
    p(
      "When it goes badly, it's like having a fast junior engineer who never gets tired, never asks questions, and guesses with total confidence.",
    ),

    h2("What it isn't"),
    ul(
      "**Not magic.** The model predicts plausible code. Plausible and correct overlap most of the time, not all of the time.",
      "**Not no-code.** There is code. Lots of it. You own every line once it ships, whether you read it or not.",
      "**Not a substitute for knowing what you want.** A vague request gets a confident, complete, wrong answer.",
      "**Not a way to skip testing.** The agent will tell you it works. That sentence is generated the same way the code was.",
    ),
    dont(
      "Don't treat “it compiled” or “the agent said it's done” as evidence. The only evidence is you using the feature and watching it do the right thing.",
    ),

    h2("The two modes"),
    p("Almost every argument about vibe coding is two people talking about different modes."),
    h3("Pure Vibe"),
    p(
      "You don't read the code. You prompt, look at the screen, prompt again. If it breaks beyond repair, you throw it away and start over.",
    ),
    p("This is the right mode for:"),
    ul(
      "A throwaway prototype to find out if an idea is any good.",
      "An internal tool only you use.",
      "A landing page for a weekend experiment.",
      "A one-off script to clean up a spreadsheet.",
      "Poking at a library to see what it can do.",
    ),
    p(
      "One rule makes Pure Vibe safe: **nothing in it matters if it's lost.** No real user data, no payments, no secrets you can't rotate.",
    ),
    h3("Engineered Vibe"),
    p(
      "The agent still writes most of the code. But you run the project like an engineer: small changes, version control, a written spec, and a check after every step.",
    ),
    p("This is the mode for anything people pay for, log into, or trust with their data."),
    table(
      ["", "Pure Vibe", "Engineered Vibe"],
      [
        ["Goal", "Find out if the idea is any good", "Still working next month"],
        ["Lifespan", "Hours to days", "Months to years"],
        ["Do you read the code?", "No", "The parts that matter: data, sign-in, money"],
        ["Version control", "Optional", "Every change"],
        ["When it breaks", "Start over", "Revert, narrow, fix"],
        ["Real users' data", "Never", "Yes, behind access rules"],
        ["Cost of a mistake", "A lost afternoon", "A leaked table or a lost customer"],
      ],
    ),
    rule(
      "Decide the mode before the first prompt. Say it out loud: “this is a throwaway” or “this is going to production.” Most disasters are Pure Vibe projects that quietly became production.",
    ),

    h2("Why people hit a wall at 80%"),
    p(
      "The first 80% is fast because it's the part the model has seen ten thousand times: a navigation bar, a login screen, a list with a form. Any reasonable guess works.",
    ),
    p(
      "The last 20% is the part specific to your product. Your pricing rules. Your odd case where a student belongs to two groups. The model has never seen that, so it guesses, and now guessing fails.",
    ),
    p("Four things pile up at the same moment:"),
    ol(
      "**The codebase outgrows the context.** Early on, the agent can see the whole project. Later it sees a slice and edits as if the rest doesn't exist.",
      "**Early shortcuts come due.** The 900-line component, the duplicated fetch logic, the state copied into three places. Each one makes the next change riskier.",
      "**Changes start to collide.** Fixing the invoice total breaks the discount code. This is a silent regression: nothing errors, the number is just wrong.",
      "**You no longer know what's in there.** You accepted forty changes without reading them. Now you can't tell the agent where to look, because you don't know either.",
    ),
    p(
      "None of this is a model problem you can wait out. Better models push the wall further away; they don't remove it. The wall is where unstated assumptions meet real requirements.",
    ),
    note(
      "The usual shape: day one, a working demo in two hours. Day five, features landing fast. Day nine, every fix breaks something else and each prompt costs more than the last. The project didn't get harder on day nine. The debt from days one to five arrived.",
    ),

    h2("What gets you past the wall"),
    p("The rest of this book, compressed:"),
    ul(
      "**Pick a boring stack** so the model is on familiar ground. (Chapter 2)",
      "**Write prompts with context, constraints, expected output and a check.** (Chapter 3)",
      "**Commit before every risky change** and keep files small. (Chapter 4)",
      "**Stop when you're looping.** Revert, narrow, bring exact errors. (Chapter 5)",
      "**Run a security and layout checklist** before anyone else sees the link. (Chapter 6)",
    ),
    p(
      "None of it is advanced. All of it gets skipped, daily, by people who then conclude the tools don't work.",
    ),

    h2("The one skill underneath"),
    p(
      "Vibe coding rewards people who can describe a system precisely and who distrust results they haven't checked.",
    ),
    p(
      "If you can write “when a user submits the form with an email that already exists, show an error under the email field and do not create a row,” you can build real software this way.",
    ),
    p("If your instinct is “make signup work,” you will build demos."),
    p("The gap between those two sentences is the whole craft."),
  ],
};
