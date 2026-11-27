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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture

- Share card/list presentation and its view controls in ResourceCollection, using ResourceCard for both modes so metadata and resource actions stay consistent across the home and catalog.

- Keep all public repository mock records, taxonomies (Dewey 000–900, CAT, formats), and pure filter helpers in `src/data/resources.ts` so routes stay stateless and filter rules remain directly testable.
- Render the decorative Hero network as independently anchored edge SVGs with semantic palette tokens and a central fade so narrow viewports retain visible nodes without compromising text legibility.
- Serve reviewed fixed HTML packages as static source with CDN media in sandboxed readers; render PDFs with dynamically imported pdf.js and provide same-origin original downloads, so uploaded code stays isolated and downloaded resources remain self-contained without caching the portal.
