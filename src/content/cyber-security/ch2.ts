import { code, dont, h2, note, p, rule, table, type Section } from "../types";

export const ch2: Section = {
  slug: "networking-and-recon",
  group: "chapters",
  kicker: "Chapter 2",
  title: "Networking & Reconnaissance Basics",
  navLabel: "2. Networking & Reconnaissance",
  lede: "Every attack is traffic before it is anything else. Learn to read it.",
  plain: false,
  blocks: [
    h2("One page load, four conversations"),
    p(
      "Type `https://app.example.com/login` and press Enter. Before a pixel changes, four separate exchanges happen, and each one exposes something different to whoever is watching the wire.",
    ),
    p(
      "**DNS.** Your machine asks a resolver for the address of `app.example.com`, normally over UDP port 53 and normally in clear text. Anyone on the path, the café's Wi-Fi included, sees which name you asked for. Encrypted variants exist (DNS over TLS on port 853, DNS over HTTPS on 443) but plain DNS is still the default in most places.",
    ),
    p(
      "**TCP.** With an address in hand, the client opens a connection to port 443 using the three-way handshake: it sends SYN, the server answers SYN-ACK, the client sends ACK. No data yet. The observer learns both IP addresses and the port.",
    ),
    p(
      "**TLS.** The client sends a ClientHello listing the protocol versions and ciphers it supports. It also carries the hostname, in a field called SNI, so the server knows which certificate to present. SNI is sent unencrypted, so the name leaks a second time. The server replies with its certificate, the two sides agree on keys, and from here on the content is encrypted.",
    ),
    p(
      "**HTTP.** Inside the tunnel goes the actual request: method, path, headers, cookies, body. An observer sees none of it. They see that a connection to `app.example.com` exists, how much data moved, and when.",
    ),
    p(
      "Keep that split in mind. TLS hides *what* you said, not *who* you talked to. And it protects the hop to the server only. What the server does with your password after decrypting it is Chapter 3's problem.",
    ),

    h2("Ports, and what silence means"),
    p(
      "A TCP port is a number from 1 to 65535 that says which program on the host should get the packet. A handful are worth knowing by heart, because finding one of them open to the internet is a finding in itself.",
    ),
    table(
      ["Port", "Service", "If it faces the internet"],
      [
        ["22", "SSH", "Expected on servers. Keys only, no passwords."],
        ["80 / 443", "HTTP / HTTPS", "Expected. 80 should only redirect to 443."],
        ["25", "SMTP", "Mail servers only."],
        ["53", "DNS", "Name servers only."],
        ["445", "SMB file sharing", "Never."],
        ["3389", "Remote Desktop", "Never. Put it behind a VPN."],
        ["3306 / 5432", "MySQL / PostgreSQL", "Never."],
        ["6379 / 27017", "Redis / MongoDB", "Never. Old defaults had no password."],
      ],
    ),
    p(
      "How a host answers a SYN tells you the state of the port. A SYN-ACK means something is listening: **open**. A RST means the host is there but nothing is on that port: **closed**. No answer at all usually means a firewall dropped the packet: **filtered**. Every port scanner is built on those three outcomes.",
    ),

    h2("DNS: the public part of your infrastructure"),
    p(
      "DNS records are public by design, which makes them the first thing anyone looks at. `dig` asks for them directly.",
    ),
    code(
      "Asking DNS questions",
      `$ dig +short app.example.com A
203.0.113.10

$ dig +short example.com MX
10 mx1.mailhost.example.
20 mx2.mailhost.example.

$ dig +short example.com TXT
"v=spf1 include:_spf.mailhost.example -all"

$ dig +short example.com NS
ns1.dnshost.example.
ns2.dnshost.example.

$ dig +short -x 203.0.113.10
web-3.hosting.example.`,
    ),
    p(
      "Five queries, and an outsider now knows where the app is hosted, which company handles the mail, which services are allowed to send email as the domain, and who runs the DNS. The MX and SPF records are a map of the third parties an attacker could impersonate in a phishing email.",
    ),
    p(
      "Subdomains are the real prize, because that's where forgotten systems live: `staging`, `old`, `vpn`, `jenkins`. You don't need to guess them. Every publicly trusted TLS certificate is recorded in Certificate Transparency logs, searchable by domain on sites such as crt.sh. Issue a certificate for `admin-test.example.com` and the name is public within minutes.",
    ),
    note(
      "Check your own domain in a Certificate Transparency search once. Most teams find at least one hostname nobody remembers creating. Each is a server someone has to patch or switch off.",
    ),

    h2("HTTP: read the headers"),
    p(
      "`curl` shows what a server says before a browser tidies it up. `-I` asks for the headers only; `-s` hides the progress meter.",
    ),
    code(
      "Response headers",
      `$ curl -sI https://app.example.com/
HTTP/2 200
content-type: text/html; charset=utf-8
strict-transport-security: max-age=31536000; includeSubDomains
content-security-policy: default-src 'self'
x-content-type-options: nosniff
x-frame-options: DENY
set-cookie: sid=9f2c...; Path=/; Secure; HttpOnly; SameSite=Lax`,
    ),
    p(
      "That's a response from a site somebody has looked after. `Strict-Transport-Security` tells browsers to refuse plain HTTP for this host for the next year. `Content-Security-Policy` limits where scripts may load from. `X-Content-Type-Options: nosniff` stops the browser guessing file types. `X-Frame-Options: DENY` stops other sites embedding the page. On the cookie, `Secure` means HTTPS only, `HttpOnly` means page scripts can't read it, and `SameSite=Lax` keeps it off most cross-site requests.",
    ),
    p(
      "When those headers are missing, you've learned something. When you see `Server: Apache/2.4.7` or `X-Powered-By: PHP/5.6.40`, you've learned more: an exact version to look up. Turn version banners off. It won't stop a determined attacker, but there's no reason to do their first step for them.",
    ),
    p("For the certificate itself, ask `openssl`:"),
    code(
      "Who issued this certificate, and when does it expire?",
      `$ openssl s_client -connect app.example.com:443 \\
    -servername app.example.com </dev/null 2>/dev/null \\
  | openssl x509 -noout -subject -issuer -dates
subject=CN = app.example.com
issuer=C = US, O = Let's Encrypt, CN = R11
notBefore=Mar  2 08:14:11 2026 GMT
notAfter=May 31 08:14:10 2026 GMT`,
    ),

    h2("Looking at packets"),
    p(
      "`tcpdump` prints packets as they pass an interface. It needs root. `-nn` stops it translating addresses and ports into names, which you want: name lookups are slow and generate traffic of their own.",
    ),
    code(
      "A TCP handshake, as tcpdump shows it",
      `# tcpdump -i eth0 -nn 'host 203.0.113.10 and tcp port 443'
10:14:02.118 IP 192.0.2.25.51514 > 203.0.113.10.443:
    Flags [S], seq 2841901, win 64240, length 0
10:14:02.131 IP 203.0.113.10.443 > 192.0.2.25.51514:
    Flags [S.], seq 7719034, ack 2841902, win 65160, length 0
10:14:02.131 IP 192.0.2.25.51514 > 203.0.113.10.443:
    Flags [.], ack 1, win 502, length 0`,
    ),
    p(
      "Each line is timestamp, source address and port, destination address and port, then the TCP flags. `[S]` is SYN, `[S.]` is SYN-ACK (the dot means ACK), `[.]` is a bare ACK. Later you'll see `[P.]` for data being pushed, `[F.]` for a polite close and `[R]` for a reset. (tcpdump prints each packet on one line; they're wrapped here to fit the page.)",
    ),
    p(
      "The quoted expression is a capture filter. Learn four words of it and you can isolate nearly anything: `host`, `port`, `net`, and `and` / `or` / `not`. To keep the packets for later, write them to a file with `-w capture.pcap` and open that in Wireshark.",
    ),
    p(
      "Wireshark decodes each protocol layer into a tree you can click through, and it has its own filter language for what's displayed. It is not the same syntax as tcpdump's, which trips up everyone once.",
    ),
    code(
      "Wireshark display filters worth memorising",
      `ip.addr == 203.0.113.10
tcp.port == 443
tcp.flags.syn == 1 && tcp.flags.ack == 0
http.request.method == "POST"
dns.qry.name contains "example"
tls.handshake.type == 1`,
    ),
    p(
      "The third line shows only connection attempts. The last shows only TLS ClientHello messages, where the SNI hostname sits in clear text.",
    ),
    p(
      "What are you looking for? Mostly three things. Credentials in the clear: any login over plain HTTP, FTP or Telnet is readable in full. DNS that looks wrong: hundreds of queries for long random-looking subdomains of one domain is how data gets smuggled out through DNS. And rhythm: a machine that contacts the same outside address every 60 seconds, around the clock, is running something that's checking in for instructions.",
    ),

    h2("Passive and active reconnaissance"),
    p(
      "Reconnaissance is finding out what a target exposes before touching any of it. The line that matters, technically and legally, is whether you send anything to the target's own systems.",
    ),
    p(
      "**Passive** recon doesn't. You read DNS records from public resolvers, Certificate Transparency logs, search engine results, public code repositories, job adverts that list the exact stack, and services such as Shodan and Censys that scan the whole internet and publish what they find. The target sees nothing, because you never talked to it.",
    ),
    p(
      "**Active** recon sends packets to the target: port scans, directory guessing, vulnerability scanners. It shows up in logs and it needs permission. Go back and read “The one rule” if you skipped it.",
    ),
    dont(
      "Don't scan from a cloud server or your home connection without checking the provider's terms. Many prohibit it, and an abuse complaint can get the account suspended even when the target was yours.",
    ),

    h2("Nmap, properly"),
    p(
      "Nmap sends probes and classifies the answers. Run without options, it checks the 1,000 most common TCP ports. As root it uses a SYN scan (`-sS`), which never completes the handshake; without root it falls back to a full connect scan (`-sT`).",
    ),
    code(
      "A version scan against the Nmap project's test host",
      `$ nmap -sV -p 22,80,443 scanme.nmap.org
Nmap scan report for scanme.nmap.org (45.33.32.156)
Host is up (0.18s latency).

PORT    STATE  SERVICE VERSION
22/tcp  open   ssh     OpenSSH 6.6.1p1 Ubuntu 2ubuntu2.13
80/tcp  open   http    Apache httpd 2.4.7 ((Ubuntu))
443/tcp closed https`,
    ),
    p(
      "`-sV` asks each open port what it is and prints the version it admits to. That SSH version dates from 2014, which is the point of the host: it's deliberately left old so that scans return something to read. On a real server, a line like that is the start of a search for known vulnerabilities.",
    ),
    p("The options you'll use most:"),
    table(
      ["Option", "What it does"],
      [
        ["-sn 192.0.2.0/24", "Find live hosts in a range. No port scan."],
        ["-p- ", "All 65,535 TCP ports instead of the top 1,000."],
        ["-sV", "Identify service and version on open ports."],
        ["-sC", "Run the default safe scripts (titles, certificates, common misconfigurations)."],
        ["-sU --top-ports 20", "UDP scan of the 20 most common ports. Slow; keep the list short."],
        ["-Pn", "Skip the ping check and scan anyway. For hosts that block ping."],
        ["-T4", "Faster timing. Fine on a good network."],
        ["-oA name", "Save results in all three output formats."],
      ],
    ),
    p(
      "A sensible first pass on a host you're responsible for is `nmap -sV -sC -oA baseline host`. Follow it with `-p-` when you have time, because the interesting service is often on port 8443 or 9200, outside the default list.",
    ),
    rule(
      "Scan yourself from the outside, on a schedule, and compare with last time. `ndiff baseline.xml today.xml` prints what changed. A port that's open this month and wasn't last month is either a deployment nobody told you about or a problem.",
    ),
    p(
      "That's also the defender's use of everything in this chapter. The attacker's reconnaissance and your inventory are the same activity. The only question is who does it first.",
    ),
  ],
};
