# Launch status

Production, including the live AI guide, is available at https://vijayportfolio-eight.vercel.app. The interrupted release was completed on 2026-11-15 from reviewed source 46ac373eaff287586bdddc2dbc4928e9d27a8b2a. This supersedes historical offline-AI, unavailable-browser and unconnected-deployment entries in ticket-records.md.

## Verified release

- Home and the Megatron, WeatherScope, F1 and Living Campus routes are covered by production HTTP smoke; missing routes return 404. Local fonts, favicon and sharing PNG work. The published project registry now generates five sitemap entries (home plus four cases); verify the deployed revision after release rather than treating a local build as deployment evidence.
- The studio, neutral monogram, project cards, cases and sample explorer are implemented. The user-approved University of North Texas master's entry (Computer Science and Engineering, August 2024 – May 2026, GPA: 4.0) is implemented in Education and guide evidence. Experience, certifications, portrait, resume and email remain empty or omitted as authorized; other personal facts and contributions await the user's later edits. GitHub is the working contact destination.
- Orca Chromium checks covered 320/390/768/1440 CSS-pixel widths, inspected screenshots, skip-link focus, mobile menu/Escape/selection, pointer project navigation, hover, demo fragments/search/reset/modal and the offline guide. No horizontal overflow or captured application console errors were found. Axe 4.14.0 reported zero violations on the rebuilt home, three cases and 404 after accessible-name fixes; manual-review items remain documented.
- Mobile Lighthouse 13.6.0 on the deployed revision scored 96 performance/100 accessibility for home and 92/100 for Megatron. LCP was 1.20s/1.27s and CLS was zero. These are simulated lab runs, not field Core Web Vitals or a standards certification. See performance-review.md.
- Fresh Windows Node 22.23.2 lint, types, all 26 application tests, build, production HTTP smoke and guidance consistency passed at the release source. HTTP smoke required execution outside the restricted network sandbox after Next reported ready but loopback requests timed out inside it. Application CI passed on Windows/macOS/Linux; guidance CI passed on Windows/Linux. The earlier 18 guidance regressions and actual next dev guidance-hash check remain recorded evidence; synchronization code did not change in this release.
- Live quality review passed 32/32 cases after fixes and targeted reruns, with 11 independent critical repeats. Real Redis concurrency/expiry/rollover/failure checks passed. Protected cloud preview exercised generation, sources, sample/project navigation, stop/retry/reset and session exhaustion. A separate deployed disable-switch drill returned offline/503 while its homepage remained available; production traffic was not interrupted.
- Public production health returns available=true. An actual browser question generated source-supported fictional Skills content, linked to the Megatron case, and suggested /projects/megatron#demo-skills. Selecting it opened that route, selected Skills and closed the guide. Inspected the answer at 880px desktop and 390x844 mobile emulation; no horizontal overflow or captured console errors. Escape restored launcher focus. The UI reported five remaining questions after one request, consistent with the six-question session cap. Private credentials matched no client/static output.

## Role lens, live demos and accessibility pass — 2026-12-06

What changed:
- **Role lens:** a `Hiring for` control (ML / AI / Full stack, deep-linkable as `?lens=`) outlines matching projects and desaturates the rest. Grayscale is used instead of opacity so quieted cards keep their contrast.
- **Try it live:** the PneumoNet Hugging Face Space loads in a sandboxed iframe on request, next to links to the live Megatron, Living Campus and Silver Predictor deployments.
- **Fit check:** summaries no longer give an overall verdict.
- **CSS:** unused legacy CSS was pruned (149 selectors, 30 KB to 16 KB).
- **Content corrections:** Silver Predictor now uses its published backtest figures (71% interval coverage, MAE slightly behind naive), and Living Campus no longer claims Llama 3.1.

Verification:
- **Local checks:** 42 tests, lint, types, build and smoke passed.
- **Accessibility:** axe-core 4.14.0 (WCAG 2.1 A/AA) found 0 violations on home, home with a lens, the guide and fit-check dialogs, two case pages and the 404, in light and dark. The first run found lens-dimming, Sources-label and gap-badge contrast failures, and all were fixed. Each state leaves one manual contrast-review item.
- **Browser:** the PneumoNet Space loaded and showed its upload interface in Chromium. 390px emulation showed no overflow.
- **Outside this repository:** Silver Predictor's Groq model is retired, so it runs in quant-only mode. This was reported to Vijay and not fixed here.

## Job-description match — 2026-12-06

What changed:
- **Entry points:** "Match a job description" in the hero and "Check fit against a role" in Contact open a fit-check dialog.
- **Flow:** the visitor pastes a posting, and `/api/chat/match` returns a summary plus up to ten requirements, each marked Evidenced, Related or Not shown here, with evidence sentences and source links. The rules are in ai-policy.md.
- **Shared server code:** the server reuses the guide's origin check, JSON body reader (now shared), release flags (now `aiConfigured`) and usage reservation. The Gemini adapter gained an optional JSON mode and output-size limits.

Verification:
- **Tests:** 41 pass, including new failing-then-passing tests for request validation, prompt handling of untrusted input, report validation and Gemini JSON mode.
- **Local endpoint:** returned 503 with AI off, 400 for a too-short posting and 403 cross-origin.
- **Mocked interface:** in Chromium at 1440px, with the API mocked in the page, I covered loading, results, sources and actions. The 390px dark bottom sheet with its offline state was checked through DevTools emulation.
- **Production:** a live comparison is checked after deploy.

## Case studies in Vijay's voice — 2026-12-06

What changed:
- **Copy:** all four case studies are rewritten in the first person from supplied and reviewed facts: repository behavior, README and report figures, and his LinkedIn project descriptions. Each covers why he built it, how it works, the decisions, and results with honest limits.
- **Page design:** a hero with a key-figure and stack card; the original illustrations; a sticky numbered contents list; and a Sources card (repository, WeatherScope report, live app) replacing the "not reproduced here" note. An "Ask the guide" button sends a project question, and three related projects appear as cards.
- **Cleanup:** the old case-page CSS is removed.
- **Chart fix:** the WeatherScope illustration's chained `T` curves overshot the chart frame (also visible on the live site). They now use a midpoint-smoothed path.

Verification:
- **Local checks:** 36 tests, lint, types and build passed. Smoke now asserts that every case page has a Sources block and a contents list.
- **Browser:** Chromium at 1440px covered Living Campus, WeatherScope and Megatron, including the sample explorer in dark mode. DevTools emulation at 390px showed no horizontal overflow on F1 (light) or Megatron (dark).

## Guide panel redesign — 2026-12-06

What changed:
- **Panel:** the guide is a native dialog styled as a 440px side panel on desktop and a bottom sheet on phones, with an online/offline status dot and the current case study name.
- **Suggestions:** they depend on the page (home questions, or questions about the open case study). Case-study links stay available when the guide is offline.
- **Answers:** a typing caret while streaming and a "thinking" indicator before the first words. Known `[source]` markers are hidden until sources arrive, then render as numbered citation links (the parser has a failing-then-passing test). Each answer has numbered source chips, action pills, Copy, and Regenerate on the latest answer.
- **Composer:** send and stop share one button, with the remaining-question count, Reset and the privacy note below.
- **Race fix:** the dialog's queued close event no longer stops a question asked right after reopening.
- **Cleanup:** the old guide CSS is removed.

Verification:
- **Local checks:** 36 tests, lint, types, build and HTTP smoke passed.
- **Mocked conversation:** in Chromium at 1440px, with `/api/chat` mocked in the page (local AI is off), I covered streaming, citations, sources, actions, Regenerate, Stop and Retry in light and dark. The "Explore sample skills" action opened `/projects/megatron#demo-skills` with Skills selected and closed the guide. Focus moves to Close on open.
- **Phone:** the 390px bottom sheet checked through DevTools emulation.
- **Not confirmed:** the Copy result in the automated tab, since clipboard access needs page focus.

## Redesign foundation and home page — 2026-12-06

What changed:
- **Stack and theme:** Tailwind CSS v4 (no preflight), Geist fonts, a cream light theme with a dark theme and lime accent, and a theme toggle that never flashes the wrong theme on load.
- **Navigation:** an island-style nav with "Ask AI" (⌘K / Ctrl+K). The old floating guide launcher is removed.
- **Hero:** the original orbit diagram now frames a halftone portrait drawn on canvas from sampled dot levels; the photo is not shipped. Beside it, a prompt panel with rotating placeholders and suggestions opens the existing grounded guide.
- **Home sections:** a stats strip, a bento grid of 7 projects plus PingBack, an experience timeline with NovaChat, UNT and Saras entries, the approach and education, and contact.
- **Guide:** knowledge now covers authorship, experience, LinkedIn and the three new projects.
- **Bug fix:** a plural "certifications" question bypassed the unknown-fact answer. A failing-then-passing test covers it.

Verification:
- **Local checks:** lint, types, 33 tests, production build and HTTP smoke passed on Windows (Node 22.23.2).
- **Browser:** Chromium at 1440px in light and dark covered the home, the guide dialog (offline state locally) and the Megatron case.
- **Phone:** device emulation at 390px over the DevTools protocol showed no horizontal overflow in either theme.
- **Keyboard and motion:** Escape returns focus to the button that opened the guide. Reduced motion stops the halftone animation, the counters and the placeholder rotation in code, but this was not re-run in an emulated browser.

Not verified: a live Gemini answer through the new hero prompt (local AI flags are off), physical devices, screen readers, and the deployed revision before push. Case pages, the guide dialog and the Megatron sample keep their earlier design through a temporary theme bridge until their redesign.

## Living Campus addition — 2026-11-15

Added a fourth selected-work card, source-reviewed case, labeled conceptual artwork, repository/app links, related-project destinations, guide quick link/context/retrieval/actions and sitemap discovery. Source provenance is recorded in content-evidence.md at upstream 3e74ec9034a1d6df7b0750c948af5002e42f8222. The app link returned HTTP 200; upstream gameplay was not reproduced. Optional project website URLs now use the same HTTPS validation as repository links; Megatron's existing destination and label are preserved.

Local lint/types/29 tests, production build, all-case HTTP smoke and client secret scan passed. The sandboxed build initially failed with EPERM writing a generated prerender directory; after checking permissions and process state, the unchanged build and smoke passed outside the sandbox. Actual Chromium checked the desktop 1440px card, mobile 390px case/chat, 320px card reflow, hover arrow/shadow, keyboard activation, guide page context/source/highlight and Megatron's Skills fragment/product link. Screenshots were inspected; no horizontal overflow or captured application console errors. Focused axe checks on home and the new case found zero violations, retaining color-contrast manual-review items; reduced-motion emulation produced automatic scrolling, no animation and zero transition duration. Six targeted live guide cases passed. Physical-device/native-zoom/screen-reader limits remain unchanged. CI and the actual production deployment are inspected after the verified commit is pushed.

## Remaining inputs and manual checks

The Living Campus follow-up adds two more behavioral regressions (31 tests total), preserves project context for generic retrieval/RAG questions, and canonicalizes spaced source IDs only against supplied evidence. All local checks and the eight-case targeted live rerun passed after the fixes; the original 32-case score remains historical. See ai-evaluation.md for the reproduced failures and corrected results.

| Item | State |
| --- | --- |
| Personal content/assets | The supplied master's education is added; other content/assets remain deferred to the user's facts. No story, GPA scale or role positioning inferred |
| Public AI | Released with gemini-3.5-flash-lite, permanent production Redis and approved caps of 25/day, 250/month and 6/session; $5 monthly target and up to $1 for testing. Request limits are not an exact invoice guarantee |
| Assistive technology | Native 200%/400% browser zoom, manual screen-reader review and real mobile virtual-keyboard/live-chat checks remain unverified; 320px reflow and keyboard paths were checked |
| Automated accessibility | Zero reported violations in tested settled states; transformed artwork/decorative symbols leave axe manual contrast-review items. No WCAG conformance claim |
| Preview/operations | Protected preview and deployed disable-switch drill passed. New Preview deployments have both AI flags false; the isolated scratch database expires on 2026-11-18. External social-service cache preview and a disruptive production rollback remain unperformed |

## Recovery record

Verified live-AI source: 46ac373eaff287586bdddc2dbc4928e9d27a8b2a, Vercel deployment dpl_FpYVFwXad9a6xzLoFGGDSqkqAxzB, project vijay_portfolio. Previous production deployment dpl_84ZDQM7SyDSqzBtV2Jjmgkzrk3jx served the same source with AI off. Protected trial: dpl_2XYXegP7CLSM67XgypMu3PPNAtNQ; disable drill: dpl_7iD71o9U27pRTmcXHcxqA55sGuJ3. Detailed synthetic records stay under ignored .agent-guidance/. Documentation-only follow-up commits may create later deployments of unchanged application code; inspect their actual status before treating them as verified.

To disable generation, set both Production AI flags false, redeploy and verify available=false plus valid POST=503 while ordinary pages work. The disable behavior was exercised on an isolated cloud deployment, not by rolling back the public site. Keep preview/production secrets and storage separate. No paid plan, domain purchase or announcement was made.
