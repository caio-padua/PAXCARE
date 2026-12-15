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

## Application structure
- Keep this private concept presentation as a single scrolling index with anchor navigation; present the complete aspirational PAX CARE experience as an integrated product narrative rather than a commercial availability matrix.
- Keep demonstrations client-side and do not simulate connected authentication or clinical operations; avoid repeated status labels, per-section warnings and access-pending modals in the experience.
- Place local-only identity, file and sharing disclosures beside the relevant action; disclose the existing real AI text submission before sending, without changing server contracts or security checks.
- Define visual styles and semantic color tokens in src/styles.css; use the shared Button variants for interactive controls.
- Implement institutional doors as client-side panels in the index, preserving the patient/doctor routes and all existing destinations; this keeps the presentation intact.
- Corporate credentials are entered only on the externally owned service, never collected by the presentation; public HTTPS destinations are configured through VITE_PAXCARE_CORPORATE_URL and VITE_PAXCARE_CORPORATE_RECOVERY_URL to avoid parallel auth or provisional URLs.
- Keep the PAXHOME preview disclosure in the patient portal presentation client-side with transient React state only; this isolates the future integration from navigation, network calls and persistent data.
- Keep the Manager-derived portal showcase in transient React state with its inventory and commercial references in `paxcare-portal.ts`; show classifications in audit documentation, not repeated UI status labels, and retain concise local-action and unapproved-price disclosures. The future Corporate catalog reader accepts only configured public HTTPS endpoints and never authenticated patient routes.
- Keep backend, AI, authentication, authorization, data, payments, catalog, monetization, secrets and business rules in Replit/Manager; Lovable is frontend-only, with the legacy report-explainer route preserved unchanged until a validated Manager API replacement exists.
- Preserve the approved PAX CARE symbol's drawing, colors, relief and proportions. Prefer a verified transparent original; otherwise remove only the background from the approved bitmap, then verify clean edges on light and dark backgrounds. Keep brand bitmaps and the existing lifestyle photo until their placement is decided.

- Render main-plan prices and portal-plan prices from the same local catalog in `paxcare-portal.ts` so owner-approved presentation values cannot diverge; this never configures Manager billing.
- Manager screen extractions live in `src/components/manager-ui/` with origins in `manager-ui-origins.json`; they must never call APIs, hold tokens or enable payments, so the public repository stays free of production operations.

- Keep product-panel relief in the shared semantic `--product-panel-bevel` token so centered B2C/B2B panels retain consistent elevation across screen sizes.
- Keep official PAXCARE raster lettering free of hue, saturation and brightness filters; match its gold ramp to the approved floating symbol and use the shared raster-light engine so size does not change the perceived metal.
