import { check, code, dont, h2, h3, note, p, rule, type Section } from "../types";

export const ch5: Section = {
  slug: "defense-detection-incident-response",
  group: "chapters",
  kicker: "Chapter 5",
  title: "Defense, Detection & Incident Response",
  navLabel: "5. Detection & Incident Response",
  lede: "Prevention fails eventually. What matters then is how soon you notice and how calmly you act.",
  plain: false,
  blocks: [
    h2("Logs that actually matter"),
    p(
      "Collecting every log from every system produces a large bill and a search box nobody opens. Start from the questions you'll need answered on a bad day and keep what answers them.",
    ),
    p(
      "Who signed in, from where, and did it follow a run of failures? That's authentication logs, for servers and for the identity provider. Who ran something as root? The sudo log. What was asked of the application, and what did it answer? Web access logs. What changed in the cloud account: new keys, new users, changed firewall rules? The provider's audit trail. What did this host talk to? DNS queries and outbound connections.",
    ),
    p(
      "Those five cover most investigations. Everything else is a refinement.",
    ),

    h2("Reading an auth log"),
    code(
      "/var/log/auth.log (lines wrapped)",
      `Mar 14 03:12:07 web-3 sshd[21877]: Failed password for
    invalid user admin from 198.51.100.23 port 51822 ssh2
Mar 14 03:12:09 web-3 sshd[21879]: Failed password for
    root from 198.51.100.23 port 51840 ssh2
Mar 14 03:41:55 web-3 sshd[22410]: Accepted publickey for
    deploy from 203.0.113.77 port 40122 ssh2`,
    ),
    p(
      "The first two lines are background radiation. Every public server collects thousands a day, and if password login is disabled they can't succeed. The third is the kind that matters: a successful login. The question to ask of every `Accepted` line is whether that user, from that address, at that hour, is normal.",
    ),
    code(
      "Summarising it",
      `# grep "Failed password" /var/log/auth.log \\
    | grep -oE "from [0-9.]+" \\
    | sort | uniq -c | sort -rn | head -5
   4312 from 198.51.100.23
    871 from 198.51.100.140
     96 from 203.0.113.201

# grep "Accepted" /var/log/auth.log
# last -a | head`,
    ),
    p(
      "The pipeline `sort | uniq -c | sort -rn` counts and ranks anything. Learn it once and you'll use it on every log format there is. `last` reads the login history from a separate file, which is a useful cross-check: if the two disagree, someone has edited one of them.",
    ),

    h2("Reading a web access log"),
    code(
      "nginx access.log (lines wrapped)",
      `198.51.100.23 - - [14/Mar/2026:03:15:02 +0000]
    "GET /.env HTTP/1.1" 404 153 "-" "curl/8.5.0"
198.51.100.23 - - [14/Mar/2026:03:15:02 +0000]
    "GET /.git/config HTTP/1.1" 404 153 "-" "curl/8.5.0"
198.51.100.23 - - [14/Mar/2026:03:15:03 +0000]
    "GET /wp-login.php HTTP/1.1" 404 153 "-" "curl/8.5.0"
203.0.113.201 - - [14/Mar/2026:04:02:44 +0000]
    "GET /backup.sql HTTP/1.1" 200 48211907 "-" "Wget/1.21"`,
    ),
    p(
      "Each entry is client address, timestamp, request line, status code, response size in bytes, referrer and user agent. The first three are an automated scanner trying well-known paths and getting 404s. Ignore them.",
    ),
    p(
      "The fourth is an incident. Someone asked for `/backup.sql`, the server said 200, and it sent 48 megabytes. Status and size are the two fields that separate an attempt from a success. Scanners are noise; a 200 where there should have been a 404 is signal.",
    ),
    code(
      "Three questions to ask of an access log",
      `# status codes, most common first
$ awk '{print $9}' access.log | sort | uniq -c | sort -rn

# busiest clients
$ awk '{print $1}' access.log | sort | uniq -c \\
    | sort -rn | head

# largest responses: size, client, path
$ awk '{print $10, $1, $7}' access.log | sort -rn | head`,
    ),
    p(
      "A sudden rise in 500s on one endpoint often means someone is feeding it input it wasn't built for. A burst of 403s from a signed-in user is someone trying doors. A response fifty times larger than usual is data leaving.",
    ),

    h2("Spotting what's abnormal"),
    p(
      "Detection is comparison. You can't call something odd until you know what ordinary looks like for this system: when people sign in, how much traffic a normal Tuesday carries, which hosts talk to which. Spend a week looking before you write a single alert.",
    ),
    p("Then the things worth waking someone for are fairly consistent across environments:"),
    check(
      "A successful login straight after many failures for the same account.",
      "An administrator signing in from a country or network they've never used.",
      "A new user, SSH key, API key or scheduled job that nobody announced.",
      "A second factor removed from an account, or a mail forwarding rule added.",
      "A server opening connections to an address it has never contacted.",
      "A process running out of /tmp or /dev/shm, or a web server spawning a shell.",
      "Logging switched off, or a gap where logs should be.",
    ),
    p(
      "Keep the list short and make each alert actionable: it should say what happened, on what, and what to check first. An alert that fires twenty times a day and is never real trains people to ignore the channel, and the real one arrives in the same channel.",
    ),
    note(
      "The cheapest high-value alert is a canary: an access key or a document that nobody has any reason to touch, placed where an intruder would look. It produces no noise in normal operation. When it fires, someone is somewhere they shouldn't be.",
    ),

    h2("Triage on a suspect host"),
    p(
      "When a host looks wrong, look before you touch. These commands read state without changing it.",
    ),
    code(
      "First look",
      `# w                          # who is logged in right now
# last -a | head -20         # recent logins
# ps auxf                    # processes, as a tree
# ss -tulpn                  # listening sockets and owners
# ss -tnp state established  # live connections
# crontab -l; ls -la /etc/cron.d /var/spool/cron
# cat /home/*/.ssh/authorized_keys /root/.ssh/authorized_keys
# ls -la /tmp /dev/shm
# find /etc /usr/local -xdev -type f -mtime -3`,
    ),
    p(
      "You're looking for what doesn't belong: a login you can't account for, a process whose parent is the web server, a listener on a high port, a cron entry that downloads something, a key in `authorized_keys` nobody recognises, files changed in the last three days in places that rarely change.",
    ),
    p(
      "Save the output somewhere off the host as you go. If the machine is compromised, treat its own tools with suspicion too, but in most real cases the intruder wasn't that careful.",
    ),

    h2("Containing a breach, step by step"),
    p(
      "The standard model has six phases: preparation, identification, containment, eradication, recovery, lessons learned. What follows is how the middle four go when it's a compromised server and you're the one holding it.",
    ),
    h3("1. Declare it and start the clock"),
    p(
      "Say out loud that this is an incident. Name one person who decides. Open a document and write the time in UTC next to everything you learn and everything you do. Under stress nobody remembers the order of events, and the order is what you'll need.",
    ),
    p(
      "If the attacker may be in your email or chat, don't coordinate there. Use a channel they can't read.",
    ),
    h3("2. Work out the scope"),
    p(
      "Which hosts, which accounts, which data? Take the indicator that tipped you off, an address, a filename, a key ID, and search every log you have for it. The first affected system you find is rarely the first one that was affected.",
    ),
    h3("3. Contain"),
    p(
      "Cut the attacker's access without destroying what you'll need to understand it. Isolate the host at the network: move it to a security group with no inbound or outbound rules, or pull the cable. Disable the accounts involved and revoke their sessions and keys.",
    ),
    dont(
      "Don't power the machine off or reinstall it as a first reaction. Memory holds the running malware and its connections, and the disk holds the route in. Lose those and you'll rebuild the server with the same hole.",
    ),
    h3("4. Preserve"),
    p(
      "Snapshot the disk. Copy the logs off. Record hashes of what you collect so you can later show it wasn't altered.",
    ),
    code(
      "Fixing the evidence",
      `$ sha256sum web-3-disk.img auth.log access.log \\
    > evidence.sha256`,
    ),
    h3("5. Eradicate"),
    p(
      "Find how they got in and close it. Then rebuild the host from a known-good image; cleaning a compromised machine in place means trusting that you found everything. Rotate every secret the host could read: database passwords, API keys, deploy tokens, the session signing key. All of them, not only the one you saw being used.",
    ),
    h3("6. Recover and watch"),
    p(
      "Bring the service back and monitor it harder than usual for a few weeks. Attackers who lose access try to return, and they try the way that worked before.",
    ),
    h3("7. Tell the people you owe"),
    p(
      "If personal data was exposed you probably have legal duties, and deadlines. Under the GDPR, the regulator must be told within 72 hours of your becoming aware. Bring in legal counsel early and tell affected customers plainly. Organisations are judged far more harshly for hiding a breach than for having one.",
    ),
    rule(
      "The order matters: contain, then preserve, then eradicate. Teams that jump to cleaning up destroy the evidence of how it happened, and get breached again through the door they never found.",
    ),

    h2("Writing the post-mortem"),
    p(
      "Write it within a week, while memory is fresh, and write it without blame. “The engineer ran the wrong command” explains nothing. “The tool let a production command run without confirmation” is something you can fix. People who expect punishment stop reporting, and then you learn about problems later.",
    ),
    code(
      "Post-mortem template",
      `INCIDENT: Public database backup downloaded
DATE: 14 March 2026      SEVERITY: High
AUTHOR: ...              STATUS: Closed

SUMMARY
Two or three sentences. What happened, in plain words.

IMPACT
What was exposed or unavailable. Who was affected. For how long.

TIMELINE (UTC)
03 Mar 16:20  backup.sql written to the web root by a
              manual export.
14 Mar 04:02  File downloaded by 203.0.113.201.
14 Mar 09:15  Analyst notices a 48 MB response in a
              routine review.
14 Mar 09:40  File removed. Incident declared.
14 Mar 11:05  Database credentials rotated.

ROOT CAUSE
Why it was possible, not who did it.

DETECTION
How we found out. How long it took. What would have
caught it sooner.

WHAT WENT WELL / WHAT DIDN'T

ACTIONS
[ ] Alert on responses over 10 MB.    Owner: ...  Due: ...
[ ] Exports write outside the web root. Owner: ...  Due: ...`,
    ),
    p(
      "The two sections people skip are the ones that pay: detection, and actions with an owner and a date. Eleven days passed between the mistake and the download in that example, and five hours between the download and anyone noticing. Those numbers, time to detect and time to contain, are the honest measure of a security programme. Drive them down.",
    ),
    p(
      "And practise before you need it. Once or twice a year, pick a scenario (“the cloud root key is on a public paste site”), put the team in a room, and walk through who does what. The first rehearsal always finds that nobody knows who can revoke the key. Better to learn that on a Tuesday afternoon.",
    ),
  ],
};
