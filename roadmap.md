# Current tasks
- [x] Write the English manuscript: preface, 48 chapters, MousaSAT capstone and appendices.
- [x] Explain MousaSAT verification boundaries without modifying the product.
- [x] Produce the PDF using the supplied cover and matching interior style.
- [x] Inspect every page and deliver the downloadable PDF.

# Rewrite (second edition draft)
- [x] Chapter 1: What Programming Actually Is — rewritten, code verified, delivered as its own PDF.
- [x] One-chapter-at-a-time workflow replaced by the full production build below.

# Complete manuscript edition
- [x] All 48 main chapters and nine MousaSAT capstone manuscripts saved.
- [x] Front matter, contents, part openers and four appendices assembled.
- [x] Complete corrected PDF delivered: 712 pages, original cover preserved.
- [x] Whole-book JS/TS syntax parser, shell/JSON/YAML checks and contact-sheet layout review.
- [x] QA report with exact verification scope saved beside the PDF.
- [ ] Before commercial publication: fresh line-by-line technical review of chapters 2-31,
      complete-program strict checks where earlier records are incomplete, provider/source
      verification, multi-session concurrency and live integration tests, full-resolution copyedit.
- Deliverables: Inside_Software_Engineering_Complete_Edition_v2.pdf and
  Inside_Software_Engineering_QA_Report.md in Files. Working manuscript remains under
  /mnt/documents/.lovable/inside-book/v2. No application was created or deployed.

# Final production edition
- [x] Chapter 4: eight unfilled placeholders replaced with reconciled figures (200k rows calculated, not measured).
- [x] Page headers on opening pages corrected; PDF rebuilt (712 pages) and scanned for artifacts.
- Deliverables: Inside_Software_Engineering_Final_Production.pdf and Inside_Software_Engineering_Final_QA_Audit.md in Files.

# Thinking Machines — initial PDF edition
- [x] Write front matter, 16-part / 52-chapter planned contents and Chapters 1–4.
- [x] Run all 12 Python/NumPy demonstrations and mathematical checks.
- [x] Produce separate downloadable PDF with supplied cover unchanged; inspect all 47 pages.
- Deliverable: Thinking_Machines_Part_I_v2.pdf. Nine contents links checked.
- Scope confirmed: PDF only, no reading website. Chapters 5–52 are future work, not included manuscript.

# Thinking Machines — complete edition (brief of 23 Dec 2026)
- [x] Part I layout fixes prepared: clearer fonts and unbroken reference links; full-edition visual review remains below.
- [x] Chapters 1–46 saved and checked (157 Python listings); Chapters 1–31 passed together, then 32–46 passed separately.
- [x] Chapter 21 equation repaired; Chapters 22–31 newly written and checked.
- [x] Chapters 32–33: deterministic workflows, bounded agents, tool execution, approval and idempotency checks.
- [x] Chapters 34–36: computer vision/OCR, diffusion/speech, vision-language/video; numerical examples checked.
- [x] Chapters 37–46: adaptation, distributed training, evaluation, security, fairness, architecture, routing, serving and lifecycle.
- [x] Read-only bibliography research completed; direct distributed-training and application-routing references added.
- [x] Chapters 47–52: all six integrated capstones written and checked.
- [x] Fresh whole-book run: all 52 chapters and 175 Python listings pass together.
- [x] Whole-manuscript review and reference-access checks; confirmed technical findings corrected. Live integrations remain outside the demonstrated scope, recorded in the QA report.
- [x] Rebuild: 583 pages, full linked contents with page numbers, 16 part openers, no [planned] labels.
- [x] Render and review all 583 pages; deliver complete PDF and exact-scope QA notes.
- Deliverables: Thinking_Machines_Complete_Edition.pdf, Thinking_Machines_Complete_QA_Report.md and Thinking_Machines_Resume_Complete.md in Files.
- Working manuscript: /mnt/documents/.lovable/thinking-machines. Book production complete; no application created.
- PyTorch disappeared between sandbox calls; install and run the complete checker in the same environment.

## Vibe Coder (reading web app)
- [x] Cover, title page, colophon, preface, six chapters and cheat sheet written as content data.
- [x] Reading layout: contents panel, progress line, prev/next, callouts, prompt cards, copy buttons, print edition.
- [x] Checked in the browser at desktop and phone widths; content tests pass; print edition exported to PDF and reviewed.

## Cyber Security (same reading app, pocket print edition)
- [x] App reorganised for several books: shelf at /, each book at /<book>/; per-book colours, print size and running heads.
- [x] Front pages and Chapter 1 written.
- [x] Chapters 2–6 and quick reference written.
- [x] Code samples syntax-checked; both books tested in the browser at desktop and phone widths; Cyber Security PDF exported with running heads and page numbers and saved to Files.

# Moo showcase site
- [x] Home page turned into a simple pin-board of all seven Moo titles.
- [x] A page per title with description, Download PDF and, where available, Read online.

## Moo book previews
- [x] Preview next to Download PDF on all nine book pages, showing original PDF pages with realistic page turns.
- [x] Bounded nearby-page rendering for large books; page jump, arrows, and single-page phone layout.
- [x] Browser checked all nine books through the final page, plus phone layout and original PDF download.

## Move to GitHub Pages
- [x] Books and covers copied into the site's own files; no page depends on Lovable file storage.
- [x] Static build of all 34 pages working from a sub-folder; preview, download and reader checked on that build.
- [x] Automatic publishing workflow added for GitHub Pages.
- [ ] Owner connects the project to GitHub and sets Pages → Source → GitHub Actions (only he can do this).
- [ ] After the GitHub Pages site is confirmed live: remove the old copies in Lovable file storage (`src/assets/*.asset.json`) with the owner's approval.

## Essay cover and preview glitch
- [x] Owner's supplied cover set for How to Write a Perfect Essay.
- [x] Preview glitch fixed: the book now fits the window at every size, the closed cover is centred, and it re-fits on resize.
