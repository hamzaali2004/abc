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

- Render brand marks through BrandMark's image mask and the shared primary token so identity and CTA colors stay synchronized.
- Use shared Button variants for command CTAs; keep precision-cursor enhancement limited to fine pointers with motion enabled, preserving native form cursors.
- Scope phone-specific layout rhythm to the mobile-refined page class and semantic scene/card hooks, preserving approved desktop styling.
- Render the Engine Blade only in the right hero column; use staggered CSS charging for idle nodes under shared motion controls, preserving keyboard and touch inspection without obstructing hero commands.
- Keep hero spatial motion in HeroField with bounded pointer offsets and time-based animation; suspend it offscreen, in hidden tabs and for reduced motion to preserve readability and performance.
- Keep hero headline grouping in semantic spans with desktop-only line locks and fluid phone wrapping so the editorial composition stays stable without clipping.
- Keep body prose styling in one global semantic rule, excluding display text and technical labels, so section-specific utilities cannot fragment typography.
- Keep integration nodes and SVG paths on the same responsive coordinate system; pause decorative motion offscreen, in hidden tabs and for reduced-motion preferences to avoid unnecessary work.
- Bundle integration brand silhouettes locally and use semantic material tokens with staggered CSS pulses so the diagram stays crisp without remote image requests or animation timers.
- Store approved implementation guides as bundled content and render them through one slug-validated route and shared editorial layout so metadata, links and presentation stay consistent without runtime services.
- Assign every workflow one primary directory cluster and generate listings from the shared content registry so navigation remains complete without duplicate entries.
- Share SiteNav across public pages, resolving homepage section anchors from the active path so every menu works outside the homepage.
- Maintain factual workflow-specific search summaries in the bundled guide registry and reuse them in metadata and article schema without invented outcomes or dates.
- Use the router-derived sitemap with explicit route decisions and bundled guide enumeration so discovery follows public content without invented modification dates.
- Initialize Google browser tracking once and emit page views on pathname changes; record inquiry conversions only after the relay accepts a submission and never send form contents to analytics.
- Submit contact inquiries directly to the owner-selected Web3Forms relay using its public form identifier, with schema validation and explicit pending, accepted and failure states.
- Keep commercial terms in one shared content module so engagement cards and scoping answers cannot drift independently.
- Link directly to the hosted client login; keep credential handling on that service and avoid simulated account access on the marketing site.
