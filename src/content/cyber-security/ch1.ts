import { code, dont, h2, note, p, rule, table, type Section } from "../types";

export const ch1: Section = {
  slug: "how-systems-break",
  group: "chapters",
  kicker: "Chapter 1",
  title: "How Systems Actually Break",
  navLabel: "1. How Systems Actually Break",
  lede: "Nobody breaks the cryptography. They log in.",
  plain: false,
  blocks: [
    h2("Breaches are boring"),
    p(
      "Read enough incident reports and the plot repeats. Someone reused a password that had already leaked from another site. A VPN appliance went eight months without a patch. A storage bucket was set to public for a demo and never set back. An engineer pasted an access key into a public repository and it was in use within minutes.",
    ),
    p(
      "None of that is clever. Attackers are economical: they take the cheapest route that works, and the cheapest route is nearly always a mistake you already knew about. The custom exploit against an unknown flaw exists, but it's expensive, and nobody spends it on a target whose admin panel accepts `admin` / `admin123`.",
    ),
    p(
      "So this book spends its pages on the ordinary failures. Fix those and you've removed most of what will be tried against you.",
    ),

    h2("Attack surface"),
    p(
      "Your attack surface is every place where input from someone you don't trust reaches something you run. It's larger than the diagram on the wiki.",
    ),
    p(
      "The obvious part is the product: web pages, API endpoints, the login form. Then there's everything around it. Subdomains somebody created two years ago. The staging copy with real data and a weaker password. An old `/api/v1` nobody turned off. Ports open on a server because a default said so. The CI system that holds deploy credentials. Every third-party script loaded into your pages and every package in your dependency tree. And the people: whoever can reset a password over the phone is part of the surface.",
    ),
    p("You can't defend what you haven't listed. Start with what's listening. On any Linux host:"),
    code(
      "What is this machine exposing?",
      `$ ss -tln
State   Local Address:Port    Peer Address:Port
LISTEN  0.0.0.0:22            0.0.0.0:*
LISTEN  0.0.0.0:80            0.0.0.0:*
LISTEN  0.0.0.0:443           0.0.0.0:*
LISTEN  0.0.0.0:5432          0.0.0.0:*
LISTEN  127.0.0.1:6379        0.0.0.0:*`,
    ),
    p(
      "Read the local address, not just the port. `127.0.0.1:6379` is Redis answering only to the machine itself, which is right. `0.0.0.0:5432` is PostgreSQL answering on every network interface the host has. Whether the internet can reach it now depends entirely on a firewall rule somewhere else, and that's one layer when you wanted two. (The real output has two queue columns that are cut here; `sudo ss -tlnp` adds the owning process.)",
    ),
    note(
      "The forgotten system is the one that gets you. Production gets reviewed. The staging box, the proof-of-concept that became permanent and the old marketing site on an unpatched CMS do not. Keep an inventory, give every entry an owner, and delete what has none.",
    ),

    h2("Threat modeling in twenty minutes"),
    p(
      "Threat modeling sounds like a workshop with sticky notes. The useful version is four questions, from Adam Shostack, that fit on a whiteboard: What are we building? What can go wrong? What are we going to do about it? Did we do a good job?",
    ),
    p(
      "Draw the feature as boxes and arrows: browser, API, database, email provider. Mark every arrow that crosses a **trust boundary**, a line where data moves between parties that shouldn't trust each other blindly. Browser to API is one. API to a third-party webhook is one. Those arrows are where things go wrong.",
    ),
    p(
      "For “what can go wrong,” STRIDE is a decent checklist: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege. You don't need to recite it. You need to stand at each arrow and ask who could lie here, and what happens if they do.",
    ),
    p("Take password reset, a flow every product has and many get wrong:"),
    table(
      ["What can go wrong", "What you do about it"],
      [
        [
          "The form says “no such account” for unknown emails, so anyone can test which addresses are registered.",
          "Same response, same timing, whether the account exists or not.",
        ],
        [
          "The token is short or predictable.",
          "At least 128 bits from a cryptographic random source.",
        ],
        [
          "The token never expires, or still works after use.",
          "Single use, expiry in minutes, store only its hash.",
        ],
        [
          "The reset link is built from the request's Host header, so an attacker makes the email point at their own domain.",
          "Build links from a configured base URL. Never from request headers.",
        ],
        [
          "No limit on requests: mailbox flooding, or brute force of the token.",
          "Rate limit by account and by source address.",
        ],
        [
          "Old sessions survive the reset, so whoever stole the account stays signed in.",
          "Revoke every session when the password changes.",
        ],
      ],
    ),
    p(
      "That table took ten minutes and no tooling. It also covers most of what a penetration tester would report against the feature. Do it before the code is written, when a fix costs a sentence.",
    ),

    h2("CIA, without the textbook"),
    p(
      "Confidentiality, integrity, availability. Every course opens with the triangle and then abandons it. It earns its keep as three blunt questions about any piece of data.",
    ),
    p(
      "**Who can read this who shouldn't?** Confidentiality is rarely lost to broken encryption. It's lost when `/invoices/1042` shows your invoice and `/invoices/1043` shows someone else's, because the code checks that you're signed in and not that the invoice is yours. TLS was perfect the whole time.",
    ),
    p(
      "**Who can change this, and would we notice?** Integrity fails when the browser sends the price along with the order and the server believes it. It fails when a payment webhook is accepted without checking its signature, so anyone who finds the URL can mark an order paid. The second half of the question matters as much as the first: a change you can't detect is worse than one you can.",
    ),
    p(
      "**What makes this stop working?** Availability is not only floods of traffic. It's a search endpoint with no result limit, a regular expression that takes minutes on one crafted string, a disk filled by debug logs, a backup that has never once been restored. Ransomware is an availability attack, and the only real answer to it is a restore you have rehearsed.",
    ),
    p(
      "The three pull against each other, and that's where judgement comes in. Lock an account after five wrong passwords and you've protected confidentiality while handing anyone the power to lock out your customers: an availability hole. Slow the attempts down instead, per account and per source, and add a second factor. Most security design is choosing which of the three you're willing to bend, for which data.",
    ),

    h2("Thinking like an attacker"),
    p(
      "A developer asks, “does it work when used correctly?” An attacker asks, “what does it do when I don't?” What if this number is negative. What if I send the request twice at the same instant. What if I skip step two of the checkout and call step three. What if I'm signed in as a customer and ask for the admin's URL anyway.",
    ),
    p(
      "Attackers also don't respect your org chart. John Lambert of Microsoft put it in one line: defenders think in lists, attackers think in graphs. You keep a list of assets, each with its own controls. The attacker sees edges: this laptop has a saved session to that wiki, the wiki has a page with a service account password, the service account can read the backups. No single item on your list was “critical.” The path through them was.",
    ),
    p(
      "The habit to build is asking of every system: if this one falls, what does it lead to? The answer is usually credentials. Stored tokens, SSH keys, cloud roles attached to a machine, environment variables. Chapter 4 is largely about cutting those edges.",
    ),

    h2("Thinking like a defender"),
    p(
      "The standard complaint is that the attacker needs to be right once and the defender every time. It's true for getting in. It reverses the moment they're inside: now the intruder has to move, look around, raise privileges and take data out, all on your ground, and each step is a chance to trip something. They have to be quiet every time. You have to hear them once.",
    ),
    p(
      "That only pays off if you've built for it. The term is defence in depth, and it means that no single failure is fatal. Trace one attack through a system that has it:",
    ),
    code(
      "One bug, four layers",
      `1. SQL injection in a search field.
   -> The app's database user can read three tables,
      not all of them, and cannot write to the users table.
2. Attacker tries to pull the data out to their own server.
   -> The app server has no outbound route except to the
      payment API. The connection is dropped.
3. Attacker tries the database credentials over SSH.
   -> SSH takes keys only, from the VPN range only.
4. Forty failed queries in a minute from one session.
   -> An alert fires. Somebody looks.`,
    ),
    p(
      "The injection bug still shipped. It became an incident report instead of a breach notification. Each layer on its own is ordinary. Together they turn “one mistake” into “four mistakes in a row,” which is a much better bet.",
    ),
    rule(
      "Assume the first control fails. For anything you build, ask what stops the attacker after the login is bypassed, after the server is compromised, after the key leaks. If the answer is “nothing,” that's the work.",
    ),

    h2("What to fix first"),
    p(
      "You'll always have more findings than time. Rank them by two things: how easy the issue is to reach and how bad the outcome is. Reachable from the internet with no login, and leading to customer data, goes first. A flaw that needs an existing admin account on the internal network goes later, however alarming the scanner's colour for it.",
    ),
    p("In practice the top of nearly every list looks the same:"),
    table(
      ["Fix", "Because"],
      [
        [
          "Multi-factor authentication on email, cloud console, code hosting, VPN",
          "Stolen passwords stop being enough.",
        ],
        [
          "Patch anything that faces the internet within days",
          "Public exploits follow advisories fast.",
        ],
        [
          "Remove what shouldn't be exposed: databases, admin panels, test systems",
          "The service that isn't reachable can't be attacked.",
        ],
        ["Tested, offline-capable backups", "The answer to ransomware and to your own mistakes."],
        ["Central logs you actually read", "Without them you find out from a customer."],
      ],
    ),
    dont(
      "Don't spend the quarter on an exotic threat while the cloud console still has accounts without a second factor. Rank by what attackers do most, not by what makes the best conference talk.",
    ),
    p(
      "The remaining chapters go through the layers in the order an attacker meets them: the network, the application, the host, and then what you do when all three weren't enough.",
    ),
  ],
};
