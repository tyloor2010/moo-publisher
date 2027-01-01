import { check, code, dont, h2, note, p, rule, type Section } from "../types";

export const ch4: Section = {
  slug: "systems-linux-identity-hardening",
  group: "chapters",
  kicker: "Chapter 4",
  title: "Systems, Linux & Identity Hardening",
  navLabel: "4. Systems, Linux & Identity",
  lede: "Misconfiguration beats the zero-day because it costs the attacker nothing.",
  plain: false,
  blocks: [
    h2("Why configuration is the real battlefield"),
    p(
      "An exploit for an unknown flaw is expensive to find and burns the moment it's used. A database with no password on a public address is free, and a search engine will list every one of them. Attackers do the arithmetic.",
    ),
    p(
      "Systems drift into that state without anyone deciding it. A default nobody changed. A firewall rule opened “for an hour” during an outage. A test account that outlived the test. Hardening is the unglamorous work of closing those, and of making the host a dead end when something on it does fall.",
    ),

    h2("Least privilege"),
    p(
      "Give every person and every program the access its job needs, and stop there. It limits what a stolen account or a hijacked process can do next. It's also the principle most often agreed with and least often applied.",
    ),
    p(
      "Start with the web application itself. If it runs as root, any bug in it is a root shell. It should run as its own unprivileged user that owns nothing but its data directory. With systemd that's a few lines in the unit file:",
    ),
    code(
      "/etc/systemd/system/app.service (excerpt)",
      `[Service]
User=app
Group=app
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/app`,
    ),
    p(
      "`ProtectSystem=strict` makes the whole filesystem read-only to the service except the paths you list. `NoNewPrivileges` stops it gaining rights through setuid programs. Run `systemd-analyze security app.service` for a scored list of what else could be tightened.",
    ),
    p("Then look at what humans can do. Two commands show most of the problem:"),
    code(
      "Who can become root, and how?",
      `$ sudo -l
User deploy may run the following commands on web-3:
    (ALL) NOPASSWD: ALL

# find / -xdev -perm -4000 -type f 2>/dev/null
/usr/bin/sudo
/usr/bin/passwd
/usr/bin/su
/usr/local/bin/backup-helper`,
    ),
    p(
      "`NOPASSWD: ALL` means that whoever gets into the `deploy` account is root, with no further step. If the account only needs to restart one service, the sudoers line should name that one command. The second command lists setuid programs, which run as their owner regardless of who starts them. The first three are standard. A custom one in `/usr/local/bin` deserves a hard look: a flaw in it is a flaw that runs as root.",
    ),

    h2("SSH"),
    p(
      "Every server with port 22 on the internet receives password guesses all day, from the first minute it's up. The fix is to make passwords irrelevant.",
    ),
    p("Create a key on your own machine and install the public half on the server:"),
    code(
      "Key-based login",
      `$ ssh-keygen -t ed25519 -C "nasser@laptop"
$ ssh-copy-id deploy@203.0.113.10`,
    ),
    p("Then turn off everything else in the server's SSH configuration:"),
    code(
      "/etc/ssh/sshd_config",
      `PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers deploy
MaxAuthTries 3
X11Forwarding no`,
    ),
    code(
      "Check, apply, confirm",
      `# sshd -t
# systemctl reload ssh
# sshd -T | grep -i passwordauthentication
passwordauthentication no`,
    ),
    p(
      "`sshd -t` checks the syntax; a typo here can lock you out. The service is called `ssh` on Debian and Ubuntu and `sshd` on Red Hat-family systems. The last command prints the setting the daemon will actually use, which matters because files in `/etc/ssh/sshd_config.d/` are read first and the first value wins. Cloud images often ship one that turns password login back on.",
    ),
    rule(
      "Keep your current session open while you test the new settings from a second terminal. If the new login fails, you still have a way in to fix it.",
    ),
    p(
      "Moving SSH to another port cuts log noise and nothing else; a full scan finds it in minutes. Better: allow port 22 only from a VPN or a fixed address range, and protect your private key with a passphrase, since the key file is now the thing worth stealing.",
    ),

    h2("Firewall: default deny"),
    p(
      "A host firewall should drop everything inbound except what you've named. On Ubuntu and Debian, `ufw` gets you there in five lines.",
    ),
    code(
      "A web server's firewall",
      `# ufw default deny incoming
# ufw default allow outgoing
# ufw limit 22/tcp
# ufw allow 80,443/tcp
# ufw enable

# ufw allow from 10.0.0.5 to any port 5432 proto tcp`,
    ),
    p(
      "`limit` allows SSH but rejects a source that opens too many connections in a short time. The last line is how a database should be reachable: from the one application server that needs it, not from everywhere. `ufw status verbose` shows the result.",
    ),
    p(
      "Underneath, ufw writes rules for the kernel's packet filter. The same policy in native nftables syntax:",
    ),
    code(
      "/etc/nftables.conf",
      `table inet filter {
  chain input {
    type filter hook input priority 0; policy drop;
    iif "lo" accept
    ct state established,related accept
    meta l4proto { icmp, ipv6-icmp } accept
    tcp dport { 22, 80, 443 } accept
  }
}`,
    ),
    p(
      "Three things undo a firewall in practice. First, a service bound to all interfaces when it only needs the local one: set `listen_addresses = 'localhost'` in PostgreSQL and `bind 127.0.0.1` in Redis, so that a firewall mistake isn't fatal. Second, Docker: a published port such as `-p 5432:5432` is opened by Docker's own rules and bypasses ufw entirely. Publish to loopback instead, `-p 127.0.0.1:5432:5432`. Third, the cloud provider's security group sits in front of all this and is frequently wider than anyone remembers.",
    ),
    note(
      "Filter outbound traffic too, on servers that hold anything valuable. A web server rarely needs to open connections to arbitrary internet addresses. If it can't, an attacker who gets code running on it has trouble downloading tools and sending data out. It's the layer that turned the injection in Chapter 1 into a non-event.",
    ),

    h2("Secrets"),
    p(
      "A secret is anything that grants access: database passwords, API keys, signing keys, tokens. They leak through the same few routes every time. Committed to a repository. Baked into a container image. Printed into a log. Left in a `.env` file the web server happens to serve.",
    ),
    p(
      "Keep them out of the code and out of the image. Inject them at runtime, from a secrets manager or the platform's own secret store, into a process that runs as a user nobody else can read. Files that hold secrets get mode 600 and a single owner.",
    ),
    p(
      "Prefer credentials that expire. A cloud role attached to a server, or a short-lived token issued to a CI job, is worthless an hour after it's stolen. A static access key created in 2021 and pasted into four places works until someone remembers to revoke it.",
    ),
    p(
      "Run a secret scanner such as gitleaks or TruffleHog as a pre-commit hook and again in CI. It's much cheaper to block the commit than to clean up after it.",
    ),
    dont(
      "Don't treat deleting a leaked key from the repository as the fix. It's still in the history, in every clone, and quite possibly in an attacker's collection already. Revoke it at the provider, issue a new one, then check the provider's logs for use you don't recognise.",
    ),

    h2("Patching"),
    p(
      "Most exploited vulnerabilities had a fix available before the attack. The gap between “patch released” and “patch installed” is where the damage happens, and for anything internet-facing, attackers measure that gap in days.",
    ),
    code(
      "Automatic security updates on Debian and Ubuntu",
      `# apt update && apt list --upgradable
# apt install unattended-upgrades
# dpkg-reconfigure -plow unattended-upgrades`,
    ),
    p(
      "Automate security updates for the operating system. Know which of your systems face the internet (VPN gateways, mail, anything with a login page) and treat advisories for those as urgent. And remove software you don't use: the package that isn't installed needs no patches.",
    ),

    h2("Identity is the perimeter now"),
    p(
      "With most systems reachable from anywhere, the account is the boundary. A valid login to the cloud console is worth more than any exploit, so identity gets the same rigour as the network.",
    ),
    p(
      "Put a second factor on everything that matters: email first, since it resets every other password, then the cloud console, code hosting, the VPN and the password manager. Not all second factors are equal. Codes by SMS can be redirected by a SIM swap, and codes from an app can be typed into a convincing fake page. Passkeys and hardware security keys are bound to the real site's address, so a look-alike domain gets nothing. Use them for administrators at least.",
    ),
    p(
      "Give each person their own account; a shared `admin` login makes every log entry anonymous. Route sign-in through one identity provider so that removing someone is a single action. Then do the dull part: when people leave, their access goes the same day, and every few months somebody reads the list of who can reach production and asks why.",
    ),
    p(
      "Service accounts need it more than people do. They have no second factor, their keys rarely rotate, and they're often granted “admin” because working out the exact permissions was tedious. Scope each to one job.",
    ),

    h2("Leave a trail"),
    p(
      "A hardened host that records nothing can't tell you whether the hardening held. Before moving on, confirm the basics are being kept.",
    ),
    code(
      "Where authentication events live",
      `# journalctl -u ssh --since "1 hour ago"
# tail -n 50 /var/log/auth.log      # Debian, Ubuntu
# tail -n 50 /var/log/secure        # RHEL, Fedora`,
    ),
    p(
      "Ship those logs to another machine. The first thing a competent intruder does with root is edit the local copies. Keep clocks synchronised, or the timeline you build later won't line up across hosts. Chapter 5 covers what to do with the logs once you have them.",
    ),

    h2("A baseline for any new server"),
    check(
      "The application runs as its own unprivileged user.",
      "SSH accepts keys only; root login is off; access is limited by source where possible.",
      "The firewall denies inbound by default and names each exception.",
      "Databases and caches listen on loopback or a private address.",
      "No secrets in the repository, the image or world-readable files.",
      "Security updates install automatically.",
      "Every administrator has a personal account with a second factor.",
      "Logs leave the host, and the clock is synchronised.",
      "An external scan shows only the ports you expect.",
    ),
    p(
      "Nine lines. A server that passes all nine is ahead of most of the internet, and none of them needed a product.",
    ),
  ],
};
