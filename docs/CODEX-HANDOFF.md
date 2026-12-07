# Agent handoff

Updated 2026-12-06 after the redesign (Tailwind, cream/dark themes, AI-first home), the guide panel, the first-person case studies, the job-description fit check, the role lens, the live demos and an accessibility pass. For older release and recovery history, see launch-status.md and ticket-records.md.

## Current state

The portfolio is live at https://vijayportfolio-eight.vercel.app (Vercel project `vijay_portfolio`, repository vijaysai1102/Portfolio_VijaySai_Chigullapally, branch `main`). Vijay has authorized a verified commit and push to main for each completed ticket. Verify Git status, CI and the Vercel deployment before acting; the snapshot below dates quickly.

| Area | Main files |
| --- | --- |
| Shell, theme, metadata | src/app/layout.tsx, globals.css (tokens + Tailwind + `legacy` layer), src/lib/theme.ts, src/components/header.tsx, footer.tsx |
| Home | src/app/page.tsx; hero.tsx, orbit-portrait.tsx, scanned-portrait.tsx (public/portrait-cutout.webp; logic in src/lib/portrait-scan.ts), ask-panel.tsx, stats.tsx, work.tsx, work-lens.tsx, live-demos.tsx, pneumonet-embed.tsx, about.tsx, experience.tsx, credentials.tsx, contact.tsx |
| Case studies | src/app/projects/[slug]/page.tsx, project-art.tsx, megatron-demo.tsx (still legacy-styled) |
| Content | src/content/portfolio.ts (profile, experience, education, certifications, projects), model.ts (validation) |
| Guide | guide.tsx, guide-turn.tsx, use-guide.ts; src/lib/guide-bridge.ts, guide-display.ts (citations), knowledge.ts, grounding.ts, guide-actions.ts |
| Fit check | job-match.tsx; src/lib/match-contract.ts, match.ts; src/app/api/chat/match/route.ts |
| Role lens | src/lib/role-lens.ts, work-lens.tsx, project `roles` in portfolio.ts |
| Server | src/app/api/chat/route.ts; src/lib/server/ai.ts, gemini.ts, request.ts, usage.ts, sse.ts |
| Verification | tests/portfolio.test.ts (48 tests), scripts/Smoke-Portfolio.mjs, .github/workflows/portfolio.yml |

## Design language

- **Themes and type:** cream light theme (`--bg #f5f3ee`) by default and a dark theme via `<html data-theme>`, both with a lime accent. Geist and Geist Mono, with a Georgia italic accent.
- **Signature elements:** the original orbit diagram (01 Models / 02 Systems / 03 Interfaces), dot grids, eyebrow rules and project illustrations are kept. The hero shows Vijay's studio headshot as a transparent cut-out (`profile.portrait`) in a break-out arch: his head rises past the curve over the arch's dot grid and `--portrait-glow`.
  - **Effects:** a lime scan band loops every 7 s, and a pointer lens reveals a halftone dot layer drawn on a canvas. Both pause off-screen and are off under reduced motion, which shows the still photo.
  - **Replacing the image:** give the new image a new file name. The Next image optimizer and the CDN cache by URL, and a stale `portrait.webp` was served once during verification.
  - **History:** he rejected the earlier full-halftone portrait, removed on 2026-12-07.
- **Patterns:** island nav, spotlight bento cards, a tracing-beam timeline, side-panel/bottom-sheet dialogs. There is one expressive effect per view, and every animation respects reduced motion.
- **Styling:** use Tailwind utilities and tokens. Old studio CSS remains only for the Megatron sample, case artwork and global element defaults, in the `legacy` layer. Preflight is not imported.

## Content rules

- **Sources:** facts come from Vijay (chat, résumé text, LinkedIn via agent-reach) and from reviewed repositories. Provenance and corrections are in content-evidence.md.
- **NovaChat:** headline numbers and the Fanvue name were approved by Vijay. Never publish prompts, architecture, schemas, code or customer data, and don't query NovaChat systems again without a fresh request.
- **Still pending:** résumé link (waiting for a résumé that includes NovaChat). Salary and other unsupplied facts stay unknown in the guide.

## AI features and limits

- **Guide:** a grounded answer streams in, `[source]` markers become numbered citations, and the panel offers source chips, allowlisted navigation actions, Copy and Regenerate.
  - **Corpus:** since 2026-12-06 every answer gets the whole approved corpus, untruncated. `selectEvidence` only orders it and names the likely records; `unpublishedTopic` keeps the local refusal for unpublished facts.
  - **Adding content:** add it to portfolio.ts (or `homeHighlights` for stat figures) and the guide and fit check see it automatically.
  - **Accuracy check:** re-run `.agent-guidance/guide-accuracy-eval.mts` after content or prompt changes. See ai-evaluation.md, "Accuracy rework".
- **Fit check:** the pasted posting is treated as untrusted data. Gemini runs in JSON mode, and the output is validated: only known statuses and sources survive, unsupported claims become gaps, and there is no score.
- **Shared limits:** both features share the session cookie under `/api/chat` and the fail-closed Upstash reservation (25/day, 250/month, 6/session). Model: gemini-3.5-flash-lite. AI flags are on in Production and off in Preview and locally. Policy is in ai-policy.md and usage-controls.md.

## Verification snapshot (2026-12-06)

- **Local checks:** lint, typecheck, 42 tests, build and HTTP smoke passed. Smoke covers the case-page Sources/contents blocks and the published experience.
- **Accessibility:** axe-core 4.14.0 (WCAG 2.1 A/AA) found 0 violations on home, home with a lens, the guide, the fit check, two case pages and the 404, in light and dark. Each state leaves one manual contrast-review item. Contrast fixes made in this pass: the lens quiets cards with grayscale instead of opacity, and the Sources label and "Not shown here" badge use the muted color.
- **Production:** real guide answers rendered with numbered citations, and a real fit check returned grounded rows.
- **Browser coverage:** 1440px in Chromium, and 390px via DevTools emulation (no horizontal overflow).
- **Not verified:** physical devices, native zoom, screen readers, social-card caches, and the clipboard result of Copy in an automated tab.

## Commands

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/Setup-AgentGuidance.ps1
npm.cmd run dev
npm.cmd run check      # lint, types, tests, build
npm.cmd run smoke      # production HTTP journey on port 3100, AI forced off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ./scripts/Sync-AgentGuidance.ps1 -Check
```

Don't run dev and build concurrently against `.next`. If the dev server shows hydration mismatches after many edits, restart it; Turbopack can serve stale server output.

## Related repositories (fixed 2026-12-06)

- **Silver Predictor (vijaysai1102/silver-predictor, 0f7d373):**
  - The agents use `openai/gpt-oss-20b` and the orchestrator and reporter use `openai/gpt-oss-120b`, all overridable with `GROQ_*_MODEL`. A retired model fails fast.
  - The workflow accepts a `dry_run` input. A real-Groq dry run completed in FULL MULTI-AGENT mode, and the published forecast refreshes on the next scheduled weekday run.
- **Living Campus (vijaysai1102/Living-Campus, d9ae5b7):**
  - Preview `qwen/qwen3.8-27b` falls back to `openai/gpt-oss-120b`, reasoning is hidden per model family, and `<think>` blocks are stripped.
  - The live Streamlit app answered in character after the deploy.

## Next candidates

- **Résumé:** a link once Vijay supplies the updated résumé.
- **Guide model:** `gemini-3.5-flash` keeps exact titles better than flash-lite, but it needs a `thinkingConfig` budget in gemini.ts first, or its answers truncate. Only switch if Vijay approves the cost.
- **Megatron sample:** restyle the explorer with tokens.
- **Assistive tech:** physical-device and screen-reader checks.
- **Domain:** a custom domain if Vijay buys one (any purchase needs his confirmation).
