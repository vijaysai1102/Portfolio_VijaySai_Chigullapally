import { parseProject, publicUrl, type Credential, type Experience, type Project } from './model';

export const profile = {
  name: 'Vijay Sai Chigullapally', shortName: 'Vijay Sai', role: 'AI Full Stack Engineer',
  availability: 'Open to ML, AI and full-stack roles',
  github: publicUrl('https://github.com/vijaysai1102'),
  linkedin: publicUrl('https://www.linkedin.com/in/vijay-sai-chigullapally-63558521b/'),
  experience: [
    { organization: 'NovaChat AI', title: 'AI Full Stack Engineer', period: 'May 2026 – Present', location: 'Remote', highlights: [
      'Own AI features end to end, from LLM workflows and Python backend services to PostgreSQL data pipelines and a TypeScript/Next.js dashboard, for an AI chat platform serving 700+ Fanvue creators.',
      'Improved AI-written fan messages through prompt engineering, context engineering and automated LLM evaluation, cutting formulaic openings from 41% to 13% across 5,000+ production messages.',
      'Built features for a multi-agent conversational AI platform (LangGraph, LangChain, Python) running about 270K AI replies a week across 145 creator accounts, including human-in-the-loop controls that change how the AI behaves with each fan.',
      'Built LLM-drafted replies for human reviewers, grounded in creator persona, fan facts and chat history, with humanization and compliance agents, automatic model failover, and Redis caching for live chat status.',
      'Contributed to long-term AI agent memory using retrieval-augmented generation (RAG), embeddings and semantic search with Pinecone (vector database), Redis and PostgreSQL, storing 220K+ facts on 3,100+ fans across 177 creators so replies recall past conversations.',
      'Built LLM guardrails using LLM-as-a-judge and structured outputs to catch off-platform contact, payment and privacy risks in reviewer messages and mass-message wording that sounds automated, cutting missed wording issues from 65% to 5% in held-out tests.',
      'Built the Human Review console, where reviewers step into AI conversations with AI-drafted replies, translation, saved scripts and timed per-fan AI pauses. Paid messages sent from review convert at 42%, against 6.6% for AI-only offers over the same weeks, at about twice the average price and 12× the revenue per message, across 40+ creator accounts.',
      'Built Mass Messages end to end: scheduled, AI-written fan messages adopted by 29 creators, delivering about 2.9M messages across 4,400+ automated runs and growing from 3 to about 1,460 runs a week in five weeks.',
      'Built AI Voice, a voice-cloning and text-to-speech feature that lets reviewers send fans voice notes in a creator\'s own AI voice, typed with expression cues or spoken and converted through speech-to-speech. Creators set up a voice by recording, uploading clips or describing one. Launched as a production pilot for 6 agencies (26 creator accounts), with 14 creator voices set up in the first two days.',
      'Built Account Analytics on bounded Postgres functions: an hourly earnings sync that keeps a 214K-row sales ledger current with a proven "data through" time for 270+ creator accounts, and a read-only reconcile check that proves the cards, chart and lists agree.',
      'Rebuilt the Fans page around a new Fanvue fan sync (35K+ subscribers and 95K+ followers across 350+ creator accounts), with the per-fan AI on/off switch working for every fan type; 1,500+ fans now have their own AI setting.',
      'Hardened Telegram alert delivery to a failure rate of about 0.7% across 20.7K creator alerts.',
    ] },
    { organization: 'University of North Texas', title: 'Research Assistant – Machine Learning', period: 'Jan 2025 – May 2026', location: 'Denton, TX', highlights: [
      'Designed and optimized CNN and Transformer architectures in PyTorch, increasing predictive accuracy by 15% over baseline models.',
      'Applied quantization and pruning to reduce inference latency by 30% for real-time deployment on resource-constrained edge devices.',
      'Built automated Python ETL pipelines over 500GB+ of unstructured research data, improving ingestion throughput by 40% with parallel processing and Parquet.',
      'Ran 45+ systematic experiments on hyperparameter sensitivity and architectural bottlenecks, achieving an 18% gain over state-of-the-art benchmarks.',
    ] },
    { organization: 'Saras Analytics', title: 'Software Engineer', period: 'Aug 2022 – Jun 2024', location: 'Hyderabad, India', highlights: [
      'Developed and scaled Node.js and TypeScript REST services for e-commerce integrations and production workflows over 100M+ records, making high-volume data exchange between external APIs and internal applications more reliable.',
      'Engineered reusable integrations for 20+ external APIs with authentication, pagination, retries, exponential backoff, rate-limit handling and structured error recovery, reducing failures from unreliable third-party services.',
      'Built event-driven backend workflows with Apache Kafka and asynchronous processing, decoupling high-volume ingestion from downstream transformation and application services to improve scalability and fault isolation across production e-commerce workloads.',
      'Built React, Redux and TypeScript interfaces on backend APIs and Snowflake datasets, giving internal teams reusable components to access and analyze production commerce data across 100M+ records.',
      'Optimized backend and data-processing services with Redis caching, asynchronous execution, batching and query optimization, cutting processing time for high-volume workloads by 30% and improving responsiveness.',
      'Implemented automated testing, Docker-based deployments, centralized logging, monitoring and CI/CD across 15+ production services and utilities, improving deployment reliability and speeding diagnosis of backend, API-integration and application failures.',
    ] },
    { organization: 'Saras Analytics', title: 'Software Engineer Intern', period: 'Feb 2022 – Jul 2022', location: 'Hyderabad, India', highlights: [
      'Developed Node.js, TypeScript and Python backend components and REST APIs for e-commerce workflows processing 1M+ records, with validation, transformation, pagination and structured error handling.',
      'Built reusable backend utilities and React/TypeScript components across 10+ integration workflows, reducing repetitive engineering work and keeping frontend, API and downstream data-processing layers consistent.',
      'Wrote 50+ unit and integration tests for backend services and data-processing components, catching edge cases such as malformed API responses, missing fields, duplicate records and inconsistent source data before production.',
    ] },
  ] as Experience[],
  education: [
    { title: 'Master’s in Computer Science and Engineering', issuer: 'University of North Texas', date: 'August 2024 – May 2026', status: 'Graduated', gpa: '4.0',
      details: 'Focus on machine learning and data engineering. Coursework in machine learning, deep learning, artificial intelligence, data science, data engineering, big data, database systems and software engineering.' },
    { title: 'Bachelor of Technology in Computer Science (Minor in Data Science)', issuer: 'Mahatma Gandhi Institute of Technology', date: 'September 2020 – June 2024', status: 'Graduated', gpa: '3.8',
      details: 'Founded CODE-MGIT, the institute’s coding club, organizing peer coding sessions, hackathons and technical workshops.' },
  ] as Credential[],
  certifications: [
    { title: 'AI for Brainstorming and Planning', issuer: 'Google', date: 'Jun 2026' },
    { title: 'ETL in Python and SQL', issuer: 'LinkedIn Learning', date: 'Apr 2026' },
    { title: 'Model Context Protocol (MCP): Hands-On with Agentic AI', issuer: 'LinkedIn Learning', date: 'Mar 2026' },
    { title: 'Machine Learning with Python: Foundations', issuer: 'LinkedIn Learning', date: 'Feb 2026' },
    { title: 'Python Essential Training', issuer: 'LinkedIn Learning', date: 'Feb 2026' },
    { title: 'Cloud Computing', issuer: 'Indian Institute of Technology, Kharagpur', date: 'Oct 2023' },
    { title: 'C-Ignite (Automation Testing)', issuer: 'Cigniti Technologies', date: 'Oct 2023' },
    { title: 'Java Programming', issuer: 'Oracle', date: 'Nov 2022' },
    { title: 'Java Foundations', issuer: 'Oracle', date: 'Oct 2022' },
    { title: 'Java Fundamentals', issuer: 'Oracle', date: 'Oct 2022' },
  ] as Credential[],
  location: 'United States · on-site, hybrid or remote',
  bio: 'I build end-to-end intelligent systems: agentic AI and autonomous LLM workflows, deep learning models, and the data pipelines and product surfaces that keep them reliable in production. Today that means shipping AI features at NovaChat AI; before that, neural-network optimization research at UNT and high-volume e-commerce backends at Saras Analytics.',
  skills: [
    { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'C++', 'R'] },
    { group: 'AI & LLMs', items: ['LLM agents', 'RAG', 'LangChain', 'LangGraph', 'Model Context Protocol', 'Prompt engineering', 'LLM evaluation', 'AI guardrails', 'NLP', 'Gemini', 'Groq'] },
    { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Quantization & pruning'] },
    { group: 'Data engineering', items: ['Apache Spark', 'Kafka', 'Airflow', 'dbt', 'ETL/ELT pipelines'] },
    { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Supabase', 'Redis', 'Pinecone'] },
    { group: 'Full stack', items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Flask', 'REST APIs', 'Electron'] },
    { group: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Azure', 'Docker', 'GitHub Actions', 'CI/CD', 'Linux'] },
    { group: 'Visualization', items: ['Tableau', 'Power BI', 'Plotly', 'Matplotlib', 'Streamlit'] },
  ],
  /** Shown first on the page: the skills the experience and projects above actually demonstrate. The full list stays below and in the guide. */
  coreSkills: ['Python', 'TypeScript', 'SQL', 'LLM agents', 'RAG', 'LangGraph', 'Model Context Protocol', 'Gemini', 'PyTorch', 'scikit-learn', 'XGBoost', 'Apache Spark', 'Kafka', 'PostgreSQL', 'Redis', 'Pinecone', 'Snowflake', 'React', 'Next.js', 'Node.js', 'Electron', 'Docker', 'GitHub Actions'] as readonly string[],
  // A PDF under public/ (for example '/vijay-sai-chigullapally-resume-2026-12.pdf') or an HTTPS URL. Setting it shows the
  // Résumé buttons and header link, enables /resume and tells the guide. Give each new version a new file name: the CDN caches by URL.
  resume: undefined as string | undefined,
  email: 'vijaysaichigullapally1@gmail.com' as string | undefined,
  // A transparent cut-out of the supplied studio headshot; its intrinsic size reserves the frame before it loads.
  // Give a replacement image a new file name: the image optimizer and CDN cache by URL and would keep serving the old one.
  portrait: { src: '/portrait-cutout.webp', alt: 'Portrait of Vijay Sai Chigullapally', width: 700, height: 667 } as { src: string; alt: string; width: number; height: number } | undefined,
};
/* Hosting notes are shown with each demo so a slow cold start reads as expected behavior rather than a broken app. */
const STREAMLIT_NOTE = 'Runs on Streamlit Community Cloud and loads only when you ask. If it has been idle it shows a wake-up screen: press the button and give it about a minute.';
/** Shown in the home-page strip and given to the guide, so a figure the visitor sees is one the guide can cite. */
export const homeHighlights: readonly { value: number; decimals: number; suffix?: string; label: string; source: string }[] = [
  { value: 6.3, decimals: 1, suffix: '×', label: 'higher paid-message conversion', source: 'NovaChat · Human Review vs AI-only' },
  { value: 2.9, decimals: 1, suffix: 'M', label: 'AI-written messages delivered', source: 'NovaChat · Mass Messages' },
  { value: 98.2, decimals: 1, suffix: '%', label: 'recall on chest X-rays', source: 'PneumoNet · ResNet50' },
  { value: 4.0, decimals: 1, label: 'GPA, MS Computer Science', source: 'University of North Texas' },
];
export const projects = [
  { id: 'megatron', title: 'Megatron', roles: ['fullstack', 'ai'], category: 'Developer tools', summary: 'A local-first control center for Claude Code skills, plugins, and usage.', stack: ['Electron', 'React', 'TypeScript', 'SQLite'], source: 'https://github.com/Megatron-HQ/Megatron', website: 'https://getmegatron.app/', demo: { kind: 'sample' }, metric: { value: '320', label: 'release downloads across 10 releases' }, role: 'Vijay designed and built most of Megatron (about 58% of its commits, with one co-contributor) and built its landing site, getmegatron.app, entirely himself. It has shipped 10 releases, v0.1.0 to v0.6.1, with 320 release downloads. Megatron parses Claude Code session transcripts to estimate token use per tool and flag unused MCP schema context, and its scanner lints skills across global, project and plugin sources with an embedded SQLite cache. The getmegatron.app site embeds the real React renderer in an isolated iframe with session-only sample data and origin-validated messaging, backed by cross-platform CI with 66 documented regression tests, 125 responsive screenshots and pixel-identical comparisons across 30 reference captures.', sections: [
    { heading: 'Why I built it', body: 'I use Claude Code every day, and my setup kept growing: skills in global folders, skills inside project repositories, more arriving with plugins, and usage history scattered across session transcripts. I wanted one place to see what I had, what was broken, and what it was costing me in context and tokens. Megatron is that place, and it is local-first, so nothing I index leaves my machine.' },
    { heading: 'How I built it', body: 'Megatron is an Electron app with a React and TypeScript interface and an embedded SQLite cache. A multi-tier scanner reads skills from global, project, and plugin sources, lints them, and streams results to the interface over IPC. A context-budget view parses session transcripts to estimate token use per tool and flags MCP schemas that occupy the context window without being used. The dashboard ties it together with a skill inventory, a command palette, a workspace file explorer, and usage panels.' },
    { heading: 'Decisions I made', body: 'Skill inspection is read-only. When Megatron changes a plugin, it goes through the Claude CLI with explicit scope and repository boundaries instead of editing executable skill files directly, so the tool that owns the installation stays in charge. For the landing site, getmegatron.app, I embedded the real React renderer in an isolated iframe with session-only sample data and origin-validated messaging, so the demo is the actual interface rather than a mockup. A visual-regression harness guards it: 66 documented regression tests, 125 responsive screenshots, and pixel-identical comparisons against 30 reference captures, running in CI on Linux, Windows, and macOS.' },
    { heading: 'Results and limits', body: 'Megatron has shipped 10 releases, v0.1.0 to v0.6.1, with 320 release downloads. I wrote most of it, about 58% of the commits alongside one co-contributor, and built the website on my own. Two honest limits: marketplace update badges compare locally cached versions rather than querying the marketplace live, and usage costs are API-equivalent estimates, not subscription bills.' },
  ] },
  { id: 'weatherscope', title: 'WeatherScope AI', roles: ['ml'], category: 'Machine learning', summary: 'From weather observations to forecasting comparisons, explainability, and an exploratory dashboard.', stack: ['Python', 'scikit-learn', 'Streamlit'], source: 'https://github.com/vijaysai1102/WeatherScope-AI', metric: { value: '0.936', label: 'R² for global daily temperature (ARIMA)' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'The question', body: 'How much forecasting signal survives when weather observations are averaged? I built WeatherScope to find out, using the Global Weather Repository to compare forecasts for temperature, humidity, and precipitation, with a Streamlit dashboard for exploring the data.' },
    { heading: 'How I built the pipeline', body: 'The forecasting module builds daily series, holds out a test window, runs statistical and tree-based models side by side, and saves every prediction and metric. Evaluation is rolling one-step-ahead over a 90-day window. These are global daily averages, not city-level forecasts, and the report says so explicitly.' },
    { heading: 'What the results showed', body: 'For global daily mean temperature, ARIMA reached an MAE of 0.249 °C, an RMSE of 0.321 °C and an R² of 0.936. Precipitation told a different story: ARIMA’s R² was 0.010, and several alternatives went negative. I report both, because the weak precipitation result says as much about aggregated weather data as the strong temperature one. The figures come from the saved report in the repository.' },
    { heading: 'What I learned', body: 'Averaging across the globe smooths away local signal and hides regional variation, so a strong temperature fit is not proof of operational forecasting skill. Model comparisons, explainability and the dashboard help interrogate the results, and short-window temperature trends should not be read as long-term climate conclusions.' },
  ] },
  { id: 'f1-rag', title: 'F1 Regulations RAG', roles: ['ai'], category: 'Applied AI', summary: 'Ask about the 2026 and 2027 FIA Formula 1 technical regulations and compare seasons with citations to the official PDFs.', stack: ['Python', 'Gemini', 'ChromaDB', 'Streamlit'], source: 'https://github.com/vijaysai1102/F1_Spec_RAG_Agent', website: 'https://f1-spec-rag-agent.streamlit.app/',
    demo: { kind: 'embed', embedUrl: 'https://f1-spec-rag-agent.streamlit.app/?embed=true', prompt: 'Ask the real agent about the F1 technical rules', note: STREAMLIT_NOTE }, metric: { value: '2', label: 'indexed FIA technical rulebooks' }, role: 'Vijay designed and built this project in his personal repository.', sections: [
    { heading: 'Why I built it', body: 'I built the first version to find the right passage in the FIA rulebook without scrolling through the whole PDF. I expanded it to answer from two editions of Section C, the 2026 rules (Issue 21) and the 2027 rules (Issue 04), so readers can trace a comparison back to both rulebooks.' },
    { heading: 'Choosing a regulation year', body: 'The terminal CLI and Streamlit chat default to 2026. In Streamlit, the Regulation year selector sets the default and the View FIA Rulebook (PDF) link opens that edition. An explicit year in the question takes priority. For example, “Compare compression-ratio testing under Article C5.4.3 in 2026 and 2027” retrieves evidence from both years.' },
    { heading: 'How retrieval works', body: 'The ingestion script can download the official PDFs, validate them against known checksums, and build each season’s index on demand. It filters struck text and green commentary, marks future-year amendments, and stores overlapping passages in separate ChromaDB collections using all-MiniLM-L6-v2 embeddings. Retrieval gives explicit article references priority and sends Gemini up to eight distinct excerpts per season.' },
    { heading: 'Reading the sources', body: 'The prompt asks Gemini to cite the season, article when identified, and a link to the official PDF page for each rule it describes. Streamlit shows the retrieved passages with links to those pages. Time-sensitive questions can also draw on a separate web lookup. The FIA PDFs are the source for binding technical provisions.' },
    { heading: 'Where coverage ends', body: 'The indexes cover the two listed Section C editions. For other seasons, the agent flags the missing rulebook. The prompt asks Gemini to acknowledge missing evidence, including when one side of a comparison is missing. Check answers against the cited PDF and check the FIA regulations index for newer issues and other regulation sections.' },
  ] },
  { id: 'living-campus', title: 'Living Campus', roles: ['ai'], category: 'Conversational AI', summary: 'A simulated campus where AI characters carry memories, changing relationships, and consequences from one conversation to the next.', stack: ['Python', 'Streamlit', 'Groq', 'SQLite'], source: 'https://github.com/vijaysai1102/Living-Campus', website: 'https://vijaysai1102-ai-npc-agent-app-fjs6j1.streamlit.app/',
    demo: { kind: 'embed', embedUrl: 'https://vijaysai1102-ai-npc-agent-app-fjs6j1.streamlit.app/?embed=true', prompt: 'Talk to the campus characters', note: STREAMLIT_NOTE }, metric: { value: '3', label: 'characters with persistent memory' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'Why I built it', body: 'Most chatbots forget you the moment a conversation ends. I wanted to see what happens when characters remember. Living Campus is a simulated campus at a fictional Westbrook University with three AI characters (a strict professor, an overworked teaching assistant, and a chaotic student friend), each with their own memories, moods, and relationship with you.' },
    { heading: 'From a message to a state change', body: 'Before every reply, the app assembles the character’s identity, current emotion, relationship scores, the five most relevant memories, campus context, and the last eight messages, then calls a Groq-hosted model (configurable; the current default is a Qwen model, after starting on Llama 3.1). The structured response carries the reply plus changes to emotion, relationships, and memory, which Python normalizes, bounds, and saves in SQLite. Six emotions and four relationship dimensions (trust, friendship, hostility, and respect) evolve with every message, and memory selection weighs importance, recency, type, and keyword overlap instead of replaying the latest messages.' },
    { heading: 'A campus that moves on its own', body: 'A simulated clock and schedules decide who is available. Gossip travels between characters through delayed, rule-based sharing without extra model calls, and authored JSON defines secrets, favors, and story arcs that the journal and semester recap reflect. Campus knowledge comes from lightweight keyword-and-tag retrieval over JSON, filtered by character and week, rather than a vector database.' },
    { heading: 'Limits and next steps', body: 'State is keyed by character, so this version is not built for isolated multi-user accounts, and remembered details are only as reliable as the model’s structured output. Next on my list: more characters, richer world-building, voice, and a multiplayer mode where your actions change how characters treat other players.' },
  ] },
  // Case-study text for PneumoNet and Silver Predictor comes from each repository's README and the figures already published here.
  { id: 'pneumonet', title: 'PneumoNet', roles: ['ml'], category: 'Machine learning',
    summary: 'Pneumonia detection from chest X-rays: a fine-tuned ResNet50 compared against a from-scratch CNN, explained with Grad-CAM, SHAP and LIME, and deployed as a live demo.',
    stack: ['PyTorch', 'ResNet50', 'Grad-CAM', 'Gradio'], source: 'https://github.com/vijaysai1102/Biomedical_Image_Classifier', website: 'https://huggingface.co/spaces/Vijaysai16/pneumonet',
    demo: { kind: 'embed', embedUrl: 'https://vijaysai16-pneumonet.hf.space/', prompt: 'Run the real model on a chest X-ray', note: 'Runs on Hugging Face Spaces and loads only when you ask; if it has been idle it can take up to a minute to wake. An educational model, not a medical device. Don’t use it for diagnosis.' },
    metric: { value: '98.2%', label: 'recall, 92–93% test accuracy' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. The README reports the fine-tuned ResNet50 at 92–93% test accuracy, 90.5% precision, 98.2% recall, 94.2% F1 and about 0.975 ROC-AUC, against 74–75% accuracy for the CNN baseline, on the Kaggle chest X-ray dataset (5,216 training and 624 test images). Images were preprocessed with Apache Spark and the model is served live on Hugging Face Spaces.', sections: [
    { heading: 'What it does', body: 'PneumoNet classifies a chest X-ray as normal or pneumonia. It compares a convolutional network trained from scratch with a fine-tuned ResNet50, explains each prediction with Grad-CAM, SHAP and LIME, and serves the model as a Gradio app on Hugging Face Spaces. It uses the Kaggle Chest X-Ray Images (Pneumonia) dataset: 5,216 training, 16 validation and 624 test images.' },
    { heading: 'How I built the models', body: 'The baseline is three convolution, ReLU and max-pooling blocks followed by a 256-unit dense layer with 0.4 dropout, trained with Adam for 10 epochs. The ResNet50 starts from ImageNet weights and trains in two stages: 12 epochs with the backbone frozen so only the classification head learns, then 5 epochs of end-to-end fine-tuning at a lower learning rate. A class-weighted cross-entropy loss handles the imbalance between normal and pneumonia images, and every hyperparameter and path lives in one config file, so training settings change without editing code.' },
    { heading: 'Explaining each prediction', body: 'Both models come with three explanation methods. Grad-CAM draws a heatmap of the lung regions that drove a prediction, SHAP gives pixel-level attributions with a gradient explainer, and LIME explains a single prediction through superpixels.' },
    { heading: 'Results and limits', body: 'The fine-tuned ResNet50 reached 92–93% test accuracy, 90.5% precision, 98.2% recall, 94.2% F1 and a ROC-AUC of about 0.975. The baseline overfit: 97% training accuracy but 74–75% on the test set. Recall is the strongest figure, so the model misses few pneumonia cases at the cost of more false alarms. The validation split holds only 16 images, and this is an educational model, not a medical device.' },
  ] },
  { id: 'silver-predictor', title: 'Silver Predictor', roles: ['ml', 'ai'], category: 'Agents + ML',
    summary: 'A fully automated daily silver price forecast: five LLM specialist agents and an XGBoost ensemble combine into a prediction with a confidence interval, rebuilt every weekday on GitHub Actions.',
    stack: ['Python', 'XGBoost', 'Groq', 'GitHub Actions'], source: 'https://github.com/vijaysai1102/silver-predictor', website: 'https://vijaysai1102.github.io/silver-predictor/',
    demo: { kind: 'embed', embedUrl: 'https://vijaysai1102.github.io/silver-predictor/', prompt: 'See today’s forecast dashboard', note: 'A static dashboard on GitHub Pages, rebuilt every weekday by GitHub Actions. Educational only, not financial advice.' },
    metric: { value: '5', label: 'LLM agents plus an XGBoost anchor, nightly' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. Its published two-year walk-forward backtest over 556 predictions reports 52.2% directional accuracy against a 50% naive baseline and a mean absolute error of $1.08, slightly behind the naive baseline’s $1.077; its 80% confidence interval covered about 71% of outcomes. It is educational only, not financial advice.', sections: [
    { heading: 'What it does', body: 'Silver Predictor forecasts the next trading day’s silver (XAG/USD) close with an 80% confidence interval and a directional probability. It runs every weekday after the US market close on GitHub Actions and publishes a static dashboard with no human in the loop. It is educational only, not financial advice.' },
    { heading: 'How the agents divide the work', body: 'Five LLM specialists on Groq each read one slice of the market: precious metals (the gold/silver ratio and gold trend), the dollar and real interest rates, industrial demand through copper and equities, macro sentiment, and technical indicators such as moving averages, RSI and momentum. An XGBoost ensemble that makes no API calls supplies a price anchor. An orchestrator agent combines the signals into the final prediction, and a reporter agent writes the plain-English daily commentary.' },
    { heading: 'Built to keep running', body: 'Market data comes from yfinance and FRED with retry and fallback. The LLM calls run one after another with pauses to stay inside Groq’s free-tier limits, each with retries and exponential backoff. A failed agent is skipped, and if every LLM call fails the pipeline falls back to the XGBoost model alone and still publishes. The dashboard reads committed static JSON, so it never calls Groq and keeps working when the API does not.' },
    { heading: 'Measuring it honestly', body: 'Each day the pipeline fetches the actual close, scores the previous prediction and logs direction, absolute error and confidence-interval coverage in SQLite. A two-year walk-forward backtest over 556 predictions reached 52.2% directional accuracy against a 50% naive baseline, with a mean absolute error of $1.08, slightly behind the naive baseline’s $1.077, and the 80% interval covered about 71% of outcomes. It edges the baseline on direction but not on error; silver is a noisy asset.' },
  ] },
].map(parseProject);

export const getProject = (id: string) => projects.find(project => project.id === id);
/** Where a project card leads: its case study when one exists, otherwise the live app, otherwise the source. */
export const projectHref = (project: Project) => project.sections.length ? `/projects/${project.id}` : project.website ?? project.source;
export const additionalWork = [
  { id: 'newgrad-job-scanner', title: 'New-grad Job Scanner', roles: ['ai', 'fullstack'], category: 'Data + agents',
    summary: 'An agent skill that finds genuinely new early-career data, ML, AI and software roles by reading each ATS’s own first-published date and screening level from the posting body.',
    stack: ['Python', 'ATS APIs', 'Agent skills'], source: 'https://github.com/vijaysai1102/newgrad-job-scanner',
    metric: { value: '85k+', label: 'live postings across ~1,300 job boards per run' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [] },
  { id: 'pingback', title: 'PingBack', roles: ['fullstack'], category: 'Developer tools',
    summary: 'Local notifications when Claude Code needs attention, with Windows and macOS platform adapters. Published on npm as pingback-cli.',
    stack: ['TypeScript', 'CLI', 'Native notifications'], source: 'https://github.com/vijaysai1102/PingBack', role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [] },
].map(parseProject);
export const publicSources = [
  { id: 'profile', title: 'About Vijay', url: '/#about' },
  ...[...projects, ...additionalWork].map(project => ({ id: project.id, title: project.title, url: project.sections.length ? `/projects/${project.id}` : project.source })),
];
