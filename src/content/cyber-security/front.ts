import { h2, p, small, type Section } from "../types";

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
    small("**Cyber Security: A Practical Guide to Cyber Security**"),
    small("by Mohamed Nasser"),
    small("Copyright © 2026 Mohamed Nasser. All rights reserved."),
    small("Published by Moo®."),
    small("First edition, 2026."),
    small(
      "No part of this publication may be reproduced, stored or transmitted in any form or by any means without the prior written permission of the publisher, except for brief quotations used in reviews.",
    ),
    small(
      "The techniques in this book are described for defence and for testing systems you own or are authorised in writing to test. Using them against anyone else's systems is illegal in most countries. The author and publisher accept no liability for misuse, or for loss or damage arising from the use of this material.",
    ),
    small(
      "Nmap, Wireshark, Burp Suite, OWASP, ZAP, Linux, OpenSSH, PostgreSQL and other product names are trademarks of their respective owners, named for identification only. No endorsement or affiliation is implied.",
    ),
    small("Cover and interior design: Moo®."),
    small("Set in Inter, Source Serif 4 and JetBrains Mono."),
  ],
};

export const beforeYouStart: Section = {
  slug: "before-you-start",
  group: "front",
  kicker: "Preface",
  title: "Before You Start",
  navLabel: "Before You Start",
  lede: "",
  plain: false,
  blocks: [
    p(
      "This is a handbook, not a textbook. It covers the part of security that a working developer or a new analyst uses every week: how systems get broken, what the traffic looks like, which bugs keep showing up in web applications, how to lock down a Linux host, and what to do at 3 a.m. when something is already wrong.",
    ),
    p(
      "It leaves out a great deal on purpose. No history of cryptography, no malware reverse engineering, no compliance frameworks. Those are real fields. They are not where you start.",
    ),
    h2("The one rule"),
    p(
      "**Only test systems you own, or systems you have written permission to test.** Not verbal permission. Not “they probably won't mind.” A port scan against a network that isn't yours can be a criminal offence: the Computer Misuse Act in the UK, the Computer Fraud and Abuse Act in the US, Law No. 175 of 2018 in Egypt, and an equivalent almost everywhere else.",
    ),
    p(
      "Everything here can be practised on your own machine, in a virtual machine, or on targets built for the purpose. Chapter 6 lists them.",
    ),
    h2("Conventions"),
    p(
      "A line starting with `$` is a command run as a normal user. A line starting with `#` is run as root. Lines without a prompt are output, trimmed where the full output would add nothing.",
    ),
    p(
      "Addresses in examples come from ranges reserved for documentation: `192.0.2.0/24`, `198.51.100.0/24` and `203.0.113.0/24`, plus the domain `example.com`. They route nowhere. The one live host that appears is `scanme.nmap.org`, which the Nmap project runs so that people have something legal to scan.",
    ),
    small("Mohamed Nasser"),
  ],
};
