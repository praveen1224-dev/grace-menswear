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

- All catalogue data lives in `src/data/` (`products.ts`, `site.ts`, `size-guide.ts`); pages and components import it and never hardcode products, offers or contact details. Why: a backend/inventory API can replace these files later without touching UI.
- Cart, wishlist, filter and sort rules are pure functions in `src/data/cart.ts` and `src/data/catalog.ts`, covered by `src/test/shop-rules.test.ts`. Why: the rules stay testable and reusable when a server takes over.
- Cart, wishlist, cart drawer and quick-view state come only from `useShop()` in `src/store/shop.tsx`, persisted to localStorage after hydration. Why: one source of truth, no SSR hydration mismatch.
- Shop filters, sort and search text live in the `/shop` URL search params. Why: category links and shared URLs open the same filtered view.
- Shared site UI (header, footer, product card, purchase panel, drawers) lives in `src/components/site/`; photos are CDN pointers under `src/assets/` listed in `src/data/images.ts`. Why: keeps binaries out of the repo and pages thin.
- Colours and fonts come from tokens in `src/styles.css` (`ink`, `silver`, `ember` plus the shadcn set). Why: one place to restyle the brand.
