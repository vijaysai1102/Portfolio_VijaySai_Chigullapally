# Megatron sample explorer contract

T27 local navigation: canonical fragments #demo-overview, #demo-skills, #demo-usage select the allowlisted sample state. URL state uses useSyncExternalStore with a stable server fallback to avoid hydration disagreement. Manual controls replace the fragment without scrolling or adding noisy history; explicit suggested links navigate normally and close chat. Same-page demo actions use native hash navigation so subscribers update. Reset returns overview and empty search. Search belongs to its view and clears when changing view. Structured chat context includes only a validated sample view for Megatron; the prompt labels its data fictional. No third-party host bridge is implied.

Promotional site HTTP response checked on 2026-11-14: 200, no frame restriction headers in that response, and no documented standalone preview route or message bridge exposed by initial HTML. This does not prove an iframe or remotely controlled preview will work. Browser host unavailable, so responsive reuse feasibility remains unverified.

Under the approved plan's bounded-alternative scope, the portfolio contains a small independent illustrative explorer, not a rebuild or embed of Megatron. All data is fictional and labeled; it has no file access or plugin execution. Ordinary product/source links are the fallback. Local rendering means no third-party-frame loading/error state exists. A client loading failure leaves server-rendered copy and external links available.

Allowlisted views: overview, skills, usage. Search filters only the current sample collection; reset returns overview and empty search. Expansion uses native dialog focus containment, Escape handling and return focus. No postMessage bridge is implemented or trusted. T27 may control these local views through validated identifiers only; never assume remote host control. Sample labels and no-actual-billing wording remain visible.

Verification: pure view/filter behavior tests plus actual production route HTTP. Browser unavailable: modal focus, Escape, reset clicks, narrow overflow and touch remain pending. These limits prevent claiming the full interactive ticket Done.

## Replica redesign, 2026-12-08

The card-list illustration did not resemble the product, so visitors got the wrong feel for it. Vijay approved rebuilding the explorer as a browser replica of the desktop app's real layout, checked against the app's own reference captures in the Megatron repository's `.fixtures/app-brand-direct/`: an icon rail, a sidebar with a lime active pill and estimated resident tokens, Skills and Plugins tables with status and source chips, and a Usage Activity panel with stat tiles, a by-day bar chart, a time-of-day heatmap and 24 hours/7 days/30 days ranges. It follows the site's light/dark theme, matching the app's two themes.

- Allowlisted views are now `skills`, `plugins` and `usage`; `skills` is the default. The retired `#demo-overview` fragment remains an alias for Skills so old links and guide answers keep working, and the alias lookup uses an own-property check so `#demo-constructor` and similar names resolve to nothing.
- Every row and number in `src/lib/demo.ts` is invented. The reference captures contain Vijay's real skills, repositories and usage; none of that is copied.
- The sidebar sections (Global/Projects/Plugin, User/Projects) filter the current view. Search and section reset when the view changes; Reset also returns the range to 30 days. History, Tokens, Cost and Models appear only as labelled, inert sidebar entries: Activity is the only usage section in the sample.
- The app's Ctrl+K search shortcut is deliberately left out because Ctrl+K opens the site's AI guide; a scoped copy opened the guide during verification.
- Grounding now describes each view with `demoGuideSummary` instead of serializing the old card items.

Verification, 2026-12-08 on the dev server: Chrome at 1536 CSS px covered the alias fragment, all three views, section filter, empty search and Clear search, Reset, range tabs, dark theme, the Expand dialog (focus on Close, Escape, focus returned to Expand) and a clean console. The site's `X-Frame-Options: DENY` blocks iframe checks, so Orca Chromium covered 320, 390 and 768 px: no page-level horizontal overflow; tables and the heatmap scroll inside their panel. Physical-device touch and screen-reader passes were not repeated.

## MCP servers view, 2026-12-08

The first replica followed captures from before Megatron shipped MCP management (documented in its v0.6.1 README and `docs/mcp-servers.md`). Vijay asked for it, so the explorer now has a fourth view, `mcp`, in the app's rail order Skills, Plugins, MCP, Usage. It is checked against the app's `.visual-verify-baselines/mcp-inventory-checked--default.png`.

- The sidebar filters by the app's sources: All servers, User, Projects, Plugins, claude.ai and Observed (servers known only from tool calls). The table shows Name, Source, Transport, Calls, Connection and Status. Connection chips use the app's wording (Connected, Needs sign-in, Failed, Tools failed, Pending approval, Disabled, Not configured); one row is Shadowed, the app's mark for a same-named server that a higher-precedence scope overrides.
- Check connections and Add server are visible but perform nothing; clicking either shows a "Sample only" notice explaining that the desktop app does this through Claude Code's own CLI. On phones the two buttons share a row without icons.
- The Usage sidebar now lists the app's eight panels, adding MCP servers and Resident tax; Activity is still the only one built.
- Guide actions label views by name ("Explore sample MCP servers"), and "mcp" joins the sample-view routing patterns.

Verification on the dev server through Orca Chromium: 1280, 390 and 320 CSS px with no page-level horizontal overflow, the claude.ai filter, the action notice, empty search, Usage's eight entries and no console errors. In one run, pointer clicks were ignored after a phone-emulated tab was resized to desktop without a reload. After a reload the same clicks worked, so this was the test setup, not the site.

Production browser follow-up, 2026-11-15: direct Skills fragment, empty search, clear-on-view-change, usage selection and Overview reset all worked. Inspected desktop/narrow expanded states, checked native keyboard containment, Escape and focus return to Expand. Pointer project navigation also worked. No horizontal overflow across the reviewed 320/390/768/1440 layouts; axe found no modal violations. This verifies the chosen local explorer, not a remote host bridge, physical-device touch or live model-guided actions. The unavailable-browser statement above is the historical implementation record.
