<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Book text is data in `src/content/` (one file per section, typed blocks); `src/components/book/` renders it; routes only compose. Why: copy edits never touch layout code, and screen and print share one renderer.
- The showcase list is data in `src/content/catalogue.ts` (cover, PDF, optional reader id); `src/components/showcase/` renders it at `/` and `/books/$id`. Why: adding a title is one entry plus two uploaded files, with no page code.
- The site must run as plain files on GitHub Pages, under a sub-folder: no server functions or server routes; book PDFs and covers live in `public/files/` and are addressed with `fileUrl()` (`src/content/files.ts`), never a Lovable asset pointer; every other root-relative address uses `import.meta.env.BASE_URL`. Why: GitHub Pages serves files only, and Lovable asset addresses do not exist there.
- `.github/workflows/pages.yml` builds with `VITE_STATIC_SITE=true` and `PAGES_BASE`; `scripts/static-pages.ts` derives the page list from `src/content/`. Why: every page must exist as an HTML file, with no list to maintain by hand.
