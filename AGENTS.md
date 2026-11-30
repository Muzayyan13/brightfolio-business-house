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

## Project rules
- Company name, contact numbers, email and social links live only in `src/lib/site-config.ts`; build every WhatsApp/mail link with its helpers. Why: the owner updates details in one place.
- Section copy, services, portfolio items and image imports live in `src/lib/site-content.ts`; components in `src/components/site/` only render them. Why: placeholder pictures and text are swapped without touching layout.
- The home page is one scrolling page with `#section` anchors; service details and the portfolio lightbox are dialogs, not routes. Why: the brief asks for in-page scrolling navigation.
- Dark sections use the `ink*` tokens and the accent is `gold` / `gold-deep` (deep for text on light). Why: keeps the charcoal, off-white and gold palette consistent.
- A separate PHP + Bootstrap 5 copy of the site is delivered as a zip in Files, not kept in this repo; content changes here must be mirrored there on request. Why: the preview cannot run PHP.
