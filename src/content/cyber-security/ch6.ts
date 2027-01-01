import { code, dont, h2, h3, note, p, rule, table, type Section } from "../types";

export const ch6: Section = {
  slug: "tools-and-career-field-guide",
  group: "chapters",
  kicker: "Chapter 6",
  title: "Essential Tools & Career Field Guide",
  navLabel: "6. Tools & Career Field Guide",
  lede: "Five tools, learned properly, cover most of the job. The rest is knowing what you're looking at.",
  plain: false,
  blocks: [
    h2("Tools don't find bugs"),
    p(
      "A tool shows you what's there. Understanding why it matters is on you. People who install forty utilities and run each once learn less than people who spend a month with two. Every tool below earns its place because it makes the fundamentals from earlier chapters visible, and each has a short list of features that do most of the work.",
    ),

    h2("Nmap"),
    p(
      "What's listening, and what is it? Chapter 2 covered the options. Three things to add once the basics are comfortable.",
    ),
    p(
      "Read the scripts' output. `-sC` runs a set of safe checks and reports page titles, certificate names, SSH host keys, and whether a service allows anonymous access. Most of what a first scan teaches you is in those indented lines, not in the port table.",
    ),
    p(
      "Save everything with `-oA`. You will want to grep last month's results, and the XML is what `ndiff` and other tools consume.",
    ),
    p(
      "And know its limits. Nmap tells you a port is open and what the service claims to be. It doesn't tell you the service is vulnerable, and a version string can be wrong or deliberately hidden.",
    ),

    h2("tcpdump and Wireshark"),
    p(
      "They're a pair. Servers have no screen, so you capture there with tcpdump and analyse on your own machine with Wireshark.",
    ),
    code(
      "Capture on the server, read it locally",
      `# tcpdump -i eth0 -nn -c 20000 -w web.pcap 'port 443'
$ scp deploy@203.0.113.10:web.pcap .
$ wireshark web.pcap`,
    ),
    p(
      "`-c` stops after a set number of packets, so a forgotten capture doesn't fill the disk. To read a capture without leaving the terminal, `tcpdump -nn -r web.pcap` prints it.",
    ),
    p("In Wireshark, four features carry most investigations:"),
    table(
      ["Feature", "Where", "Why"],
      [
        [
          "Display filters",
          "The bar at the top",
          "Cut ten thousand packets down to the forty that matter.",
        ],
        ["Follow stream", "Right-click a packet", "Reassembles one conversation as readable text."],
        [
          "Conversations",
          "Statistics menu",
          "Who talked to whom, and how much. Find the heavy talker.",
        ],
        [
          "Protocol hierarchy",
          "Statistics menu",
          "What kinds of traffic are in the capture. Spot what shouldn't be.",
        ],
      ],
    ),
    p(
      "The best first exercise costs nothing: capture your own laptop for five minutes while you browse, then account for every destination. You'll learn the protocols, and you'll learn what your machine sends when you aren't doing anything.",
    ),

    h2("Burp Suite"),
    p(
      "Burp is an intercepting proxy. Your browser sends its traffic through it, and you see, pause and edit every request before it reaches the server. For web application testing it's the standard, and the free Community edition is enough to learn on.",
    ),
    p(
      "Setup is three steps. Burp listens on `127.0.0.1:8080`. Point a browser at that proxy, or use the browser that ships inside Burp and skip the configuration. Install Burp's CA certificate in that browser so it can read HTTPS traffic. Do this in a browser profile you use for nothing else.",
    ),
    table(
      ["Tool in Burp", "Use"],
      [
        [
          "Proxy › HTTP history",
          "Every request the app made. Read it top to bottom once per feature.",
        ],
        [
          "Repeater",
          "Resend one request with changes and compare responses. You'll spend most of your time here.",
        ],
        [
          "Intruder",
          "Send many variations of a request. Throttled in the free edition, but usable.",
        ],
        ["Decoder", "Convert Base64, URL and hex encodings back and forth."],
        ["Comparer", "Diff two responses to see what a changed parameter did."],
      ],
    ),
    p(
      "The access control test from Chapter 3 is a Repeater job: capture a request as user A, swap in user B's session cookie, send, and see whether the server still answers. No scanner does that as well as you will by hand.",
    ),
    p(
      "The paid edition adds an automated scanner and removes the throttling. Worth it for professional work, unnecessary for learning.",
    ),

    h2("ZAP"),
    p(
      "ZAP, known for most of its life as OWASP ZAP, does the same core job as Burp and is free and open source throughout, automated scanner included. The interface is less polished. The automation is better.",
    ),
    p(
      "That makes it the natural choice for a pipeline. Its baseline scan crawls a site and reports passive findings (missing headers, cookies without flags, information leaks) without attacking anything, which is safe to run against a staging site on every deploy.",
    ),
    code(
      "ZAP baseline scan from its container image",
      `$ docker run --rm -t ghcr.io/zaproxy/zaproxy:stable \\
    zap-baseline.py -t https://staging.example.com`,
    ),
    p(
      "Use Burp or ZAP for manual work, whichever you prefer, and ZAP in CI. Learn one deeply before touching the other; the concepts transfer in an afternoon.",
    ),

    h2("The small tools"),
    p(
      "Half of daily security work is done with programs that are already installed. `curl` to send one exact request. `dig` for DNS. `openssl s_client` to inspect a certificate. `ss` for sockets. `grep`, `awk`, `sort` and `uniq` to turn a log into an answer, and `jq` to do the same to JSON. Get fluent in these before reaching for anything with a logo.",
    ),
    table(
      ["Tool", "Learn it when"],
      [
        ["ffuf or gobuster", "You need to find unlinked paths and files on a web server."],
        ["sqlmap", "After you can find and exploit SQL injection by hand. Never before."],
        ["Metasploit", "When you study how known exploits are delivered. Not a starting point."],
        ["Hashcat", "When you want to see for yourself how fast weak password hashes fall."],
        [
          "Kali Linux",
          "It's a distribution with the tools pre-installed. Convenient, not a skill.",
        ],
      ],
    ),
    dont(
      "Don't run an automated exploitation tool you couldn't replace by hand. If you don't understand what it sent, you can't interpret the result, you can't explain it in a report, and you can't tell whether you just damaged something.",
    ),

    h2("Practising legally"),
    p("You need targets you're allowed to attack. There are plenty, and the good ones are free."),
    h3("On your own machine"),
    p(
      "Deliberately vulnerable applications run locally and can be broken without consequence. OWASP Juice Shop is the best known: a modern single-page shop with around a hundred flaws and a scoreboard.",
    ),
    code(
      "Juice Shop, reachable only from your own machine",
      `$ docker run --rm -p 127.0.0.1:3000:3000 \\
    bkimminich/juice-shop`,
    ),
    p(
      "Note the `127.0.0.1`. A deliberately vulnerable application should never listen on an address other people can reach. DVWA and WebGoat are older alternatives in the same spirit. For host and network practice, build two virtual machines on a host-only network and attack one from the other.",
    ),
    h3("Online"),
    table(
      ["Platform", "Good for"],
      [
        [
          "PortSwigger Web Security Academy",
          "Web vulnerabilities, with labs for each. Free, and the best single resource on the subject.",
        ],
        [
          "OverTheWire: Bandit",
          "Linux command line, taught through SSH challenges. Start here if the shell is new.",
        ],
        ["TryHackMe", "Guided rooms that explain as they go. Gentle on beginners."],
        ["Hack The Box", "Less guidance, more realistic machines. Move here second."],
        ["picoCTF", "Beginner capture-the-flag problems, available all year."],
      ],
    ),
    h3("Real systems, with permission"),
    p(
      "Bug bounty programmes, run directly or through platforms such as HackerOne and Bugcrowd, invite testing of live products. Read the scope before sending a single request: it lists which domains are covered, which techniques are forbidden, and how to report. Out-of-scope testing isn't covered by the invitation, and “I meant well” is not a defence.",
    ),
    rule(
      "If you find a problem somewhere that has no programme, report it privately through the site's security contact (many publish one at /.well-known/security.txt), give them time, and don't access more data than it took to confirm the issue.",
    ),

    h2("Twelve weeks, if you're starting from zero"),
    table(
      ["Weeks", "Do", "You're done when"],
      [
        [
          "1–2",
          "Linux shell and networking. OverTheWire Bandit. Capture your own traffic in Wireshark.",
          "You can explain every packet in a page load.",
        ],
        [
          "3–6",
          "Web security. PortSwigger labs on SQL injection, authentication, access control, XSS, SSRF. Then Juice Shop.",
          "You can find each of Chapter 3's bugs without a hint.",
        ],
        [
          "7–8",
          "Build a small server. Harden it with Chapter 4's baseline. Scan it from outside.",
          "The scan shows only what you intended.",
        ],
        [
          "9–10",
          "Detection. Attack your own server, then find yourself in the logs. Write three alerts.",
          "Someone else could follow your timeline.",
        ],
        ["11–12", "One beginner CTF. Write up two things you solved.", "The write-ups are public."],
      ],
    ),
    p(
      "The write-ups matter more than they look. Explaining a bug in plain words is the job, in every role, and a page of clear explanations says more to an employer than a list of tools.",
    ),

    h2("The jobs, honestly"),
    p("“Cyber security” is half a dozen different occupations that share a vocabulary."),
    table(
      ["Role", "A normal day"],
      [
        [
          "SOC analyst",
          "Triaging alerts, deciding which are real, escalating. Shift work. The most common entry point.",
        ],
        [
          "Penetration tester",
          "Testing a client's systems against a scope and a deadline. Then writing the report, which is half the job.",
        ],
        [
          "Application security engineer",
          "Reviewing designs and code, building guardrails into the pipeline, talking developers through fixes.",
        ],
        [
          "Cloud or infrastructure security engineer",
          "Access policies, network design, hardening, automation. Mostly engineering.",
        ],
        [
          "Incident responder",
          "Investigating breaches: logs, disk images, timelines. Calm under pressure, careful with evidence.",
        ],
        [
          "Governance, risk and compliance",
          "Policies, audits, vendor reviews. Little hacking, a great deal of influence.",
        ],
      ],
    ),
    p(
      "Few people start in security. Most arrive from development, system administration or support, and the background shows: the best application security engineers used to ship code, and the best responders used to run servers. If you're a developer now, you are closer than you think.",
    ),
    p(
      "On certificates: some are filters and some are tests. An entry-level one such as Security+ gets a CV past a keyword screen. A practical exam such as OSCP shows you can do the work under time pressure, and is respected for penetration testing roles. Neither replaces being able to demonstrate something you built or broke. Pick at most one for the role you want and spend the rest of the time practising.",
    ),
    note(
      "What gets people hired is evidence: a home lab you can describe, write-ups that show how you think, a small tool you wrote, a detection rule you contributed to an open project. Interviewers ask “tell me about something you found.” Have an answer.",
    ),

    h2("How not to get lost"),
    p(
      "The field is wide and loud, and it's easy to spend a year sampling. A few habits keep you moving.",
    ),
    p(
      "Go deep on one area before spreading out. Web is a good first choice: the targets are everywhere and the feedback is immediate. Keep returning to fundamentals; someone who understands HTTP, TCP and Linux permissions picks up any new tool in a day. Keep notes on everything you learn, in your own words, searchable. And build things, because you can't properly attack or defend a system you couldn't have built.",
    ),
    p(
      "Finally, hold the line from the first page. The skills in this book work the same on systems that aren't yours, and the only thing separating a security professional from a criminal is permission. Get it in writing, stay inside it, and report what you find.",
    ),
  ],
};
