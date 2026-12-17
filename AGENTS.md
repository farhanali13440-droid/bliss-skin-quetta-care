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
- Single landing page in src/routes/index.tsx with section anchors; content data lives in src/lib/clinic.ts. Why: one-page clinic site, all CTAs go to phone/WhatsApp.
- Keep the WhatsApp Community header and footer page-specific in src/routes/whatsapp-community.tsx; that page renders no links or buttons other than COMMUNITY_JOIN_URL CTAs. Why: it is a distraction-free landing page and must not alter the homepage header/footer.
- Join clicks are recorded from the browser by a fire-and-forget keepalive request in src/lib/join-click-tracking.ts, and stats are read only through the aggregate database function. Why: the link must open instantly and raw click rows are never readable.
- All Meta Pixel code lives in src/lib/metaPixel.ts behind META_PIXEL_ID validation; pages call its fire-and-forget helpers and never touch fbq directly. Why: one switch keeps tracking inert and the allowed events in one place.
