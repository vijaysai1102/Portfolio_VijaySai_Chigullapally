# Content evidence and update process

## Profile, experience and redesign facts — supplied and approved in chat, 2026-12-06

- **Role and positioning:** Vijay is an AI Full Stack Engineer at NovaChat AI (remote, since October 2026). He is open to ML, AI and full-stack roles. LinkedIn: the supplied profile URL.
- **Experience:** the UNT Research Assistant and Saras Analytics entries are taken from his resume text, with its figures kept as written.
- **NovaChat figures:** the PRs, creators, messages, runs, review coverage and alert numbers are aggregate counts as of 2026-12-06. Vijay approved publishing them and naming Fanvue. NovaChat internals (prompts, architecture, schemas, code, customer data) are confidential and must never be published here. The feature is called "Mass Messages" everywhere, not "Mass Messages V1", because it is fully built.
- **NovaChat figures added at Vijay's request, 2026-12-06** (aggregate, read-only queries):
  - **Human Review:** 17 Nov – 5 Dec 2026, paid messages sent from review were bought at 41.6% (79 of 190) against 6.6% for AI-only offers in the same window. Average price was $28.97 vs $14.74, and revenue per message $12.05 vs $0.97, across 43 creator accounts. Reviewers choose which conversations to step into, so this compares the two channels and is not a controlled experiment. Ratios are published; dollar totals are not.
  - **Analytics:** the earnings ledger holds 214K rows, and 274 creator accounts have a proven "data through" time.
  - **Fans page:** the fan sync covers 352 creator accounts, 35.7K subscribers with subscription facts and 95.3K followers. More than 1,500 fans have a per-fan AI setting (`ai_switch_events`).
  - Vijay named "analytics" and "AI on/off for individual subscribers" as his first tickets. Analytics is backend #676/#685/#713/#726 and dashboard #242/#243/#245. The AI on/off work maps to the Fans page (dashboard #255) and fan sync (backend #714/#715/#716/#725), where the per-fan AI switch spans subscribers and followers.
- **Authorship:** Megatron is mostly Vijay's work: 193 of 335 commits (about 58%), with one co-contributor. The getmegatron.app landing site is entirely his: 59 of 66 commits. Release counts (10) and asset downloads (320) come from GitHub releases. The other listed projects are personal repositories on his GitHub.
- **New projects:** PneumoNet, Silver Predictor and New-grad Job Scanner. Their summaries and figures come from each repository's README (for example, PneumoNet's 92–93% accuracy and 98.2% recall). None was rerun for this site. PingBack's npm package name comes from its README.
- **From Vijay's LinkedIn profile (read via agent-reach at his request, 2026-12-06):**
  - the US location and on-site/hybrid/remote preference;
  - the bio, adapted from his About text;
  - skill groups, combined with his resume and repositories;
  - graduation status and the master's focus and coursework;
  - the B.Tech in Computer Science (Minor in Data Science) from Mahatma Gandhi Institute of Technology, September 2020 – June 2024, GPA 3.8, with the CODE-MGIT club he founded;
  - ten certifications with issuer and date. Credential URLs were not captured, so no links are shown.
- **Further LinkedIn project facts:** Megatron's demo-site test figures (66 regression tests, 125 screenshots, 30 reference captures), PneumoNet's Spark preprocessing, and Silver Predictor's backtest (52.2% directional accuracy over 556 predictions, MAE $1.08). These are his own reported results and were not reproduced here.
- **Corrections from live checks (2026-12-06):**
  - Silver Predictor's published `predictions.json` backtest reports 71% coverage for its 80% interval and a $1.08 MAE that is slightly behind the naive $1.077, so the site now says that instead of the LinkedIn "about 80%".
  - Living Campus's `config/settings.py` now defaults to a Qwen model on Groq, so the case study no longer says it calls Llama 3.1.
  - The same file showed the predictor's LLM agents failing because Groq no longer serves `llama-3.1-8b-instant`, leaving it in quant-only mode. At his request it was fixed in silver-predictor 0f7d373 (gpt-oss models, verified by a real-Groq dry run), and Living Campus gained a production-model fallback in d9ae5b7.
- **Skills (replaced 2026-12-06 from his résumé's Technical Skills section, at his request):** eight groups (Languages, AI & LLMs, Machine learning, Data engineering, Databases, Full stack, Cloud & DevOps, Visualization). The list was curated for ML, AI and full-stack roles. Left out as basic, overlapping or less relevant: HTML5/CSS3, Git, Jira, Excel, Data Structures/Algorithms, GenAI/"AI Agents"/"LLMs" (covered by LLM agents), Hadoop, Oracle, Flutter, Selenium, Seaborn and Looker. Gemini, Groq, XGBoost, Electron, Next.js and Quantization & pruning are kept from his repositories and UNT experience. "MLOps" was dropped because it is vague and not on the résumé.
- **Home-page highlights:** the four stat-strip figures live in `homeHighlights` in portfolio.ts, so the guide can cite exactly what the page shows (for example 6.3×, which is 41.6% ÷ 6.6%).
- **Public email:** vijaysaichigullapally1@gmail.com, supplied for publication. The résumé link is deferred until it includes NovaChat.
- **Portrait (replaced 2026-12-07 at Vijay's request):**
  - **Now shown:** the hero shows a studio headshot he supplied, cut out from its gray backdrop and exported with transparency as `public/portrait-cutout.webp` (700×667, metadata stripped). It sits in a "break-out" arch over the site's dot grid and lime glow, with a looping scan band and a pointer lens that reveal a halftone dot layer (his choice of "option 3"). The full-size source is not committed.
  - **Rejected:** the earlier halftone of a different photo ("looks very bad"). Generated treatments made from that photo were also tried and set aside in favour of this image: low-poly, neural mesh, poster, code art and graded cut-outs.

## Education — supplied and approved in chat, 2026-11-16

Vijay supplied University of North Texas, a master's in Computer Science and Engineering, August 2024 to May 2026, and GPA 4. The approved public entry uses “Master’s in Computer Science and Engineering,” “August 2024 – May 2026,” and “GPA: 4.0.” No GPA denominator, formal degree abbreviation, coursework, honors or personal journey was supplied or inferred. The shared education record feeds the visible section and profile evidence for the AI guide. The guide's evidence labels these as recorded study dates; current enrollment status is not supplied, so “is pursuing” must not be inferred. Experience, certifications, biography, portrait, email, resume and personal project-contribution details still await supplied content.

## Living Campus — source review 2026-11-15

Reviewed public repository [Living-Campus at 3e74ec9034a1d6df7b0750c948af5002e42f8222](https://github.com/vijaysai1102/Living-Campus/tree/3e74ec9034a1d6df7b0750c948af5002e42f8222) through agent-reach's GitHub CLI backend. Inspected README, app.py, config/settings.py, ai/gemini_client.py, ai/prompt_builder.py, core/database.py, core/memory_manager.py, core/rag_retriever.py, core/gossip_engine.py and the clock/story modules. No upstream code, tests, or paid character conversation were executed for this review.

The source supports a fictional Westbrook University simulation in Streamlit, Groq-generated structured replies, SQLite character state, typed memories ranked by importance/recency/keyword overlap, bounded emotion/relationship changes, simulated schedules, delayed rule-based gossip, and authored JSON secrets/favors/arcs. Context retrieval is keyword/tag and time aware, not a vector database. Database tables key character state by NPC; do not claim isolated accounts, permanent hosted storage or measured scale. Emotions/relationships are simulation state, not evidence of human-like cognition.

Repository metadata still mentions Llama 3.1. The reviewed settings instead default GROQ_MODEL to qwen/qwen3.8-27b with an environment override, and the legacy gemini_client.py imports the Groq client. The portfolio names Groq without promising current model availability. The repository's published Streamlit app URL returned HTTP 200 on review; this establishes a resolving link, not tested gameplay, model quality, or persistence across hosting restarts. The conceptual portfolio artwork is original and labeled; it is not an app screenshot. No personal contribution or sole-authorship claim is inferred.

Additional work: PingBack README and repository metadata reviewed via GitHub CLI on 2026-11-14. Listed as non-fork; no sole-authorship inference is made. Scope states Claude Code notifications on Windows/macOS and separates agent adapters from core routing. Real notification delivery was not exercised. Only this reviewed additional item is included; no automatic repository dump or unsupported nanoGPT authorship claim.

Public data lives in src/content/portfolio.ts; parseProject validates IDs, required fields, arrays, sections and HTTPS destinations and projects only known public fields. Private provenance lives here, outside public content imports. Run test/check/smoke after edits and inspect the resulting page before publishing personal facts. The supplied master's education is published; experience and certifications remain empty, and no resume/email/portrait is supplied.

Reviewed on 2026-11-14 through agent-reach's GitHub CLI route: Megatron README and docs/skill-scanner.md; WeatherScope README, outputs/reports/REPORT.md and src/forecasting.py on master; F1 README, src/ingestion.py and src/rag_agent.py. These were source inspections, not application runtime verification. Case studies must retain that distinction. Source descriptions are allowed; personal contribution/role claims are deferred.

WeatherScope's report concerns global daily means, not local forecasts; compare one-step-ahead 90-day holdout evaluation and retain negative precipitation findings. F1 ingestion reads a local PDF (README download wording does not match implementation); retrieval uses MiniLM embeddings and Chroma, while the generation prompt requests article citations and permits labeled general knowledge. Neither prompting nor a source review proves answer accuracy.
