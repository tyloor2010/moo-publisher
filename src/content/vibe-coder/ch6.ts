import { check, code, dont, h2, note, ol, p, rule, table, ul, type Section } from "../types";

export const ch6: Section = {
  slug: "shipping-without-embarrassment",
  group: "chapters",
  kicker: "Chapter 6",
  title: "Shipping Without Embarrassment (Security, Auth & Launch)",
  navLabel: "6. Shipping Without Embarrassment",
  lede: "The agent builds what you ask for. Nobody asked it to be attacked.",
  plain: false,
  blocks: [
    h2("Why generated apps ship with holes"),
    p(
      "An agent aims for “the feature works when used as intended.” Security is about what happens when someone uses it in a way you didn't intend, and unless you ask, nobody checks that.",
    ),
    p(
      "The result is a recognisable set of gaps. Five of them account for most public embarrassments. Go through each before anyone outside your team gets the link.",
    ),

    h2("1. Secret keys in client code"),
    p(
      "Everything in your frontend is public. Anyone can open developer tools and read every string your app ships, keys included.",
    ),
    p("There are two kinds of keys, and mixing them up is the classic leak:"),
    table(
      ["Kind", "Examples", "Where it may live"],
      [
        [
          "Public",
          "Supabase anon (publishable) key, Stripe publishable key",
          "Browser code. Designed to be seen.",
        ],
        [
          "Secret",
          "Supabase service role key, Stripe secret key, AI provider keys, email-sending keys",
          "Server only. Never in the browser.",
        ],
      ],
    ),
    p(
      "A secret key in the browser means anyone can use your account: run up an AI bill, send email as you, or read your whole database. The service role key bypasses every access rule.",
    ),
    p(
      "Watch the prefixes. In many setups, any environment variable starting with `VITE_` or `NEXT_PUBLIC_` is bundled into browser code on purpose. A secret behind one of those prefixes is published.",
    ),
    code(
      "Find leaked keys",
      `Search the whole project for secret keys used in client-side
code: service role keys, any key starting with sk_, AI provider
keys, and any secret behind a VITE_ or NEXT_PUBLIC_ variable.
List file and line. Don't change anything yet.`,
    ),
    p(
      "Then check the live site yourself: open developer tools and search the loaded scripts for `sk_` and `service_role`.",
    ),
    dont(
      "If a secret was ever committed or deployed, deleting it isn't enough. It's in the git history and possibly in someone's cache. Rotate it: create a new key in the provider's dashboard and revoke the old one.",
    ),
    p(
      "Anything that needs a secret goes through server code, an edge function or a server route, that holds the key and exposes only the one operation the app needs.",
    ),

    h2("2. Missing Row-Level Security"),
    p(
      "With Supabase, the browser talks to the database directly using the public key. That's safe only when the database itself decides who may read and write each row. That mechanism is Row-Level Security, or RLS.",
    ),
    p(
      "Without RLS on a table, anyone holding your public key, which is everyone, can read, change and delete every row in it. No hacking involved. One request from a browser console.",
    ),
    p(
      "Agents create tables quickly and forget the policies, or add a policy that allows everything to make an error go away.",
    ),
    code(
      "RLS: users reach only their own rows",
      `alter table public.notes enable row level security;

create policy "read own notes"
  on public.notes for select
  using (auth.uid() = user_id);

create policy "insert own notes"
  on public.notes for insert
  with check (auth.uid() = user_id);

create policy "update own notes"
  on public.notes for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "delete own notes"
  on public.notes for delete
  using (auth.uid() = user_id);`,
    ),
    p("Check three things on every table:"),
    ol(
      "RLS is **enabled**. A table with policies but RLS switched off is unprotected.",
      "No policy says `using (true)` on data that isn't meant to be public.",
      "Writes have a `with check`, so a user can't insert a row that belongs to someone else.",
    ),
    p(
      "Then test it for real. Create two accounts. Sign in as the second and try to open the first account's data by changing the ID in the address bar. If it loads, you have a leak.",
    ),
    rule(
      "Hiding a button is not security. If the admin page is protected only because regular users don't see the link, it's public. The check has to happen where the data lives.",
    ),
    p(
      "Admin roles need the same care. Keep roles in a separate table that users can't write to. Never in a profile field the user can edit, and never in the browser's local storage.",
    ),

    h2("3. Unvalidated input"),
    p(
      "Every field is a place where someone will type something you didn't plan for: an empty string, 50,000 characters, a negative quantity, a price of zero.",
    ),
    p(
      "Validation in the browser is for helpful messages. It isn't protection; anyone can skip your form and send the request directly. Validate again on the server, where it can't be bypassed.",
    ),
    code(
      "One schema, used on both sides",
      `import { z } from "zod";

export const orderSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(100),
  note: z.string().trim().max(500).optional(),
});

// Server: never trust the incoming body.
const parsed = orderSchema.safeParse(body);
if (!parsed.success) {
  return new Response("Invalid order", { status: 400 });
}`,
    ),
    p("Two rules cover most of the rest:"),
    ul(
      "**Never take prices, totals or user IDs from the browser.** Look the price up on the server. Take the user from the session.",
      "**Never render user text as HTML.** If you see `dangerouslySetInnerHTML` fed with anything a user typed, that's a script injection hole.",
    ),

    h2("4. Broken mobile layouts"),
    p(
      "You built it on a laptop. Most of your first visitors will open the link on a phone, from a chat app.",
    ),
    p(
      "Check at 390 pixels wide, a common phone width, using the device toolbar in developer tools. Then check on a real phone:",
    ),
    ul(
      "Can you reach and tap every button? Targets under about 44 pixels are hard to hit.",
      "Is the text readable without zooming?",
      "Do forms work with the on-screen keyboard open, or does it cover the submit button?",
      "Do tables and long words fit, or are they cut off?",
      "Do dialogs fit the screen, and can they be closed?",
    ),

    h2("5. Horizontal overflow"),
    p(
      "The page slides sideways and there's a white strip on the right. It reads as broken instantly, and it's nearly always one element: a fixed width, a long unbroken string, an image with no maximum width, or a wide table.",
    ),
    code(
      "Find the overflowing element",
      `// Paste in the browser console at phone width.
document.querySelectorAll("*").forEach((el) => {
  if (el.getBoundingClientRect().right > window.innerWidth) {
    console.log(el);
  }
});`,
    ),
    p(
      "Fix the element it reports: let it shrink, wrap, or scroll inside its own box. Don't paper over it with `overflow-x: hidden` on the whole page. That hides the strip and cuts off the content.",
    ),

    h2("The manual test pass"),
    p(
      "Automated checks are good. They don't replace twenty minutes of using your own product the way a stranger would. Do this in a private browser window, so no saved session helps you.",
    ),
    ol(
      "**Sign up** with a new email. Does the confirmation arrive? Does the link work?",
      "**Sign out, sign in.** Then try a wrong password. Then reset the password.",
      "**Do the main thing** the app exists for, start to finish, with realistic data.",
      "**Do it wrong.** Empty form. Huge text. Double-click submit. Refresh halfway. Press back.",
      "**Open a protected page while signed out.** Paste the address directly.",
      "**Use a second account.** Try to see or edit the first account's data.",
      "**Phone.** Repeat steps 1 to 3 on a real device.",
      "**Slow network.** Throttle the connection in developer tools. Is there a loading state, or a blank page?",
      "**Empty state.** What does a brand-new user with no data see?",
      "**Console.** Any red errors during all of the above?",
    ),
    p(
      "Write down everything that fails. Fix them one at a time, each as its own prompt and commit.",
    ),
    note(
      "Double-clicking submit is the test that finds the most real bugs. Two orders, two charges, two emails. Disable the button while the request is in flight, and make the server refuse duplicates.",
    ),

    h2("Launch small"),
    p(
      "Share with five people before five hundred. Watch one of them use it without helping. You'll learn more in ten minutes of silence than in a week of prompting.",
    ),
    p("Before the link goes out:"),
    check(
      "Error tracking is on, so you hear about crashes before users tell you.",
      "You have a database backup and you know how to restore it.",
      "You know how to roll back to the previous version.",
      "A spending cap is set on anything that costs money per use.",
      "A contact address is visible in the app.",
    ),
    p(
      "Then ship. A small, checked product in front of real people beats a large, unchecked one in a private tab.",
    ),
  ],
};
