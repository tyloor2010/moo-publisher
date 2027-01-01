import { code, compare, dont, h2, h3, note, ol, p, rule, ul, type Section } from "../types";

export const ch5: Section = {
  slug: "debugging-the-fix-loop",
  group: "chapters",
  kicker: "Chapter 5",
  title: "Debugging When the AI Gets Stuck in a Loop",
  navLabel: "5. Debugging the Fix Loop",
  lede: "When the same bug survives three fixes, the problem is no longer the bug. It's the conversation.",
  plain: false,
  blocks: [
    h2("Recognise the loop"),
    p("The fix loop has a signature:"),
    ul(
      "You report a bug. The agent says “I see the issue” and changes something.",
      "The bug is still there, or it's gone and something else broke.",
      "You report that. The agent says “I see the issue” again.",
      "Feature A works when B is broken, and B works when A is broken.",
      "The diffs get larger each round.",
      "The agent starts undoing its own earlier fixes.",
    ),
    p(
      "Each round adds code. The agent rarely removes a failed attempt before trying the next, so half-fixes pile up, each changing behaviour a little. By round five the original bug is buried under four new ones.",
    ),
    rule(
      "Three strikes. If the same problem survives three attempts, stop prompting. Another “still broken, try again” has never fixed anything.",
    ),

    h2("Why it happens"),
    p("Three causes, usually together."),
    p(
      "**The agent is guessing.** “It's broken” says nothing about what is wrong. So the agent matches the symptom to its most common cause and patches that. If your bug has an uncommon cause, it never lands on it.",
    ),
    p(
      "**The context is poisoned.** The chat now contains several wrong theories, stated confidently, by the agent itself. It treats its own earlier output as fact and builds on it.",
    ),
    p(
      "**The scope is too wide.** The agent edits five files to fix a problem that lives in one line, and each extra edit is a chance to break something that worked.",
    ),

    h2("Step 1: Stop and revert"),
    p(
      "Go back to the last commit where things worked, or at least where only the original bug existed. This is why Chapter 4 made you commit.",
    ),
    p(
      "It feels like losing progress. You're losing four layers of wrong guesses. That is progress.",
    ),

    h2("Step 2: Reproduce it yourself"),
    p("Before writing another prompt, make the bug happen on purpose and write down:"),
    ol(
      "The exact steps. “Sign in as a student, open Sessions, click the second row.”",
      "What you expected.",
      "What happened instead.",
      "Whether it happens every time, only sometimes, or only for some data.",
    ),
    p(
      "A lot of loops end right here, because writing the steps shows you the bug isn't what you thought. “Save doesn't work” turns out to be “save works, the list doesn't refresh.” Different problem. Different fix.",
    ),

    h2("Step 3: Bring evidence"),
    p("Open the browser's developer tools. Two tabs matter:"),
    ul(
      "**Console:** red errors, each with a message and a trace pointing at a file and line.",
      "**Network:** the failed request, its status code and the response body. 401 means not signed in. 403 means not allowed. 500 means the server crashed. 200 with wrong data means the logic is wrong, not the plumbing.",
    ),
    p("Copy the full text. Not a paraphrase. Not a screenshot of half of it."),
    compare({
      bad: "The save button is still broken. Fix it properly this time.",
      badNote: "No steps, no error, no expected behaviour. And “properly” invites a rewrite.",
      good: `Steps: sign in as a teacher, open a course, change the title, click Save.
Expected: the title updates and a confirmation shows.
Actual: nothing visible happens. The title is unchanged after a reload.

Console:
PATCH /rest/v1/courses?id=eq.42 403 (Forbidden)

Response body:
{"code":"42501","message":"new row violates row-level security policy for table courses"}

Don't change any code yet. Explain what this error means and which policy is involved.`,
      goodNote:
        "The error names the cause: a database access rule, not the button. No amount of editing the button would have fixed it.",
    }),

    h2("Step 4: Diagnose before fixing"),
    p("Ask for an explanation first, and forbid edits:"),
    code(
      "Diagnose only",
      `Don't change any code.
1. Explain in plain words what is causing this.
2. Point to the exact file and lines.
3. Say how confident you are and what would prove it.`,
    ),
    p(
      "If the explanation is vague, “there may be an issue with state management,” the agent doesn't know. Don't let it fix what it can't explain. Ask for evidence instead:",
    ),
    code(
      "Add evidence",
      `Add console.log lines that print courseId and the request
payload right before the save request is sent.
Change nothing else.`,
    ),
    p("Run it. Paste the output back. Now you're both looking at facts."),

    h2("Step 5: Narrow the fix"),
    p("Once the cause is named, constrain the repair:"),
    code(
      "Narrow fix",
      `Fix only the cause you identified, in that file.
Do not refactor, rename or improve anything else.
Show me the diff before applying it.`,
    ),
    p(
      "A correct fix for a real bug is usually small. Five lines. If the proposed fix is two hundred lines across six files, either the diagnosis is wrong or the agent is redecorating.",
    ),

    h2("When to start a fresh session"),
    p("Start a new chat when any of these is true:"),
    ul(
      "You've been through three failed attempts.",
      "The agent refers to code or files that no longer exist.",
      "It brings back something you explicitly removed.",
      "It contradicts what it said ten messages ago.",
      "The session is hours old and has covered several unrelated tasks.",
    ),
    p(
      "A fresh session sees the code as it is, without the pile of wrong theories. Give it a clean handoff:",
    ),
    code(
      "Handoff to a new session",
      `Context: Tutor Desk, React + TypeScript + Supabase.
Problem: teachers can't save course title changes.
Evidence: PATCH to courses returns 403, code 42501
(row-level security violation).
Already ruled out: the form, the button handler and the
request payload (logged and correct).
Task: read the security policies on the courses table and
tell me why an update by the course owner is rejected.
Don't change anything yet.`,
    ),
    p(
      "“Already ruled out” is the most valuable line. It stops the new session from walking the same dead ends.",
    ),
    dont(
      "Don't paste the old conversation into the new one. You're starting over to get rid of it.",
    ),

    h2("Bugs that hide"),
    h3("Silent regressions"),
    p(
      "Nothing errors. A number is just wrong, or a button that used to work does nothing. These come from changes that touched more than they should have.",
    ),
    p(
      "Find them with history: go back commit by commit until the behaviour is right. The commit after that one is the culprit. `git bisect` automates the search, but with small commits you can do it by hand in a few minutes. Then show the agent that one diff and ask what in it could cause the symptom.",
    ),
    h3("Hallucinated APIs"),
    p(
      "The error says a function or option doesn't exist. The agent invented it, or it belongs to another version. Don't let it guess a replacement. Paste the relevant page of the library's documentation and say: “use only what's on this page.”",
    ),
    h3("Works here, fails live"),
    p(
      "Nearly always one of three things: a missing environment variable, a database rule that differs between environments, or a hard-coded `localhost` address. Check those before anything else.",
    ),

    h2("Read twenty lines"),
    p(
      "The uncomfortable part: sometimes the fastest way out is to open the file the error points to and read the twenty lines around it.",
    ),
    p(
      "You don't need to be able to write it. You need to see that the function is called `updateCourse` but the button calls `saveCourse`, or that the condition says `>` where the rule says `>=`. Ask the agent to explain any line you can't follow, “explain line 42 in plain words,” and it becomes a tutor instead of a guesser.",
    ),
    note(
      "A loop is a missing fact. The agent doesn't have it and neither do you. Every step in this chapter is a way to go and get the fact instead of asking again.",
    ),
  ],
};
