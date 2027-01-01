import { check, h2, table, type Section } from "../types";

export const quickReference: Section = {
  slug: "quick-reference",
  group: "back",
  kicker: "Back Matter",
  title: "Quick Reference",
  navLabel: "Quick Reference",
  lede: "The commands and checklists from the book, in one place.",
  plain: false,
  blocks: [
    h2("Commands by question"),
    table(
      ["Question", "Command"],
      [
        ["What is this host listening on?", "`ss -tulpn`"],
        ["Where does this name point?", "`dig +short name A`"],
        ["Who handles its mail?", "`dig +short domain MX`"],
        ["What headers does the site send?", "`curl -sI https://host/`"],
        ["Who issued the certificate?", "`openssl s_client -connect host:443 -servername host`"],
        ["Which ports are open, and what runs there?", "`nmap -sV -sC -oA scan host`"],
        ["What changed since the last scan?", "`ndiff old.xml new.xml`"],
        ["What's on the wire right now?", "`tcpdump -i eth0 -nn 'port 443'`"],
        ["Which SSH settings are in force?", "`sshd -T`"],
        ["What can this user run as root?", "`sudo -l`"],
        ["Which programs are setuid?", "`find / -xdev -perm -4000 -type f`"],
        ["Who logged in recently?", "`last -a`"],
        [
          "Which addresses fail SSH logins most?",
          '`grep "Failed password" auth.log | grep -oE "from [0-9.]+" | sort | uniq -c | sort -rn`',
        ],
        [
          "Which status codes is the site returning?",
          "`awk '{print $9}' access.log | sort | uniq -c | sort -rn`",
        ],
      ],
    ),

    h2("Web review, per endpoint"),
    check(
      "Every query is parameterised.",
      "The server checks ownership of every object it returns or changes.",
      "Admin functions are refused on the server, not just hidden.",
      "User text is encoded on output; no raw HTML sinks.",
      "Any URL the server fetches comes from an allowlist.",
      "Session cookies are Secure, HttpOnly and SameSite.",
      "Login, reset and sign-up are rate limited.",
    ),

    h2("New server"),
    check(
      "Application runs as an unprivileged user.",
      "SSH: keys only, no root login.",
      "Firewall: deny inbound by default.",
      "Databases bound to loopback or a private address.",
      "No secrets in code, images or readable files.",
      "Automatic security updates.",
      "Logs shipped off the host.",
    ),

    h2("First hour of an incident"),
    check(
      "Declare it. One person decides. Start a UTC timeline.",
      "Move to a channel the attacker can't read.",
      "Scope: which hosts, accounts, data.",
      "Isolate at the network. Do not power off.",
      "Disable affected accounts; revoke sessions and keys.",
      "Snapshot disks; copy logs off; record hashes.",
      "Only then: find the way in, rebuild, rotate every secret.",
    ),
  ],
};
