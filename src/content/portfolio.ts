import { parseProject, publicUrl, type Credential, type Experience } from './model';

export const profile = {
  name: 'Vijay Sai Chigullapally', shortName: 'Vijay Sai', role: 'AI Full Stack Engineer',
  availability: 'Open to ML, AI and full-stack roles',
  github: publicUrl('https://github.com/vijaysai1102'),
  linkedin: publicUrl('https://www.linkedin.com/in/vijay-sai-chigullapally-63558521b/'),
  experience: [
    { organization: 'NovaChat AI', title: 'AI Full Stack Engineer', period: 'Oct 2026 – Present', location: 'Remote', highlights: [
      'Shipped 265 merged pull requests in eight weeks across a Python backend and a TypeScript/Next.js dashboard for an AI chat platform serving 700+ Fanvue creators.',
      'Built the Human Review console, where reviewers step into AI conversations with AI-drafted replies, translation, saved scripts and timed per-fan AI pauses. Paid messages sent from review convert at 42%, against 6.6% for AI-only offers over the same weeks, at about twice the average price and 12× the revenue per message, across 40+ creator accounts.',
      'Built Mass Messages end to end: scheduled, AI-written fan messages adopted by 29 creators, delivering about 2.9M messages across 4,400+ automated runs and growing from 3 to about 1,460 runs a week in five weeks.',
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
      'Developed and scaled Node.js and TypeScript REST services for e-commerce integrations over 100M+ records.',
      'Engineered reusable integrations for 20+ external APIs with pagination, retries, backoff, rate-limit handling and structured error recovery.',
      'Built event-driven Kafka workflows and React/Redux interfaces on Snowflake data; Redis caching, batching and query tuning cut processing time by 30%.',
      'Implemented automated testing, Docker deployments, logging, monitoring and CI/CD across 15+ production services.',
    ] },
    { organization: 'Saras Analytics', title: 'Software Engineer Intern', period: 'Feb 2022 – Jul 2022', location: 'Hyderabad, India', highlights: [
      'Developed Node.js, TypeScript and Python REST APIs for e-commerce workflows processing 1M+ records.',
      'Built reusable backend utilities and React/TypeScript components across 10+ integration workflows, with 50+ unit and integration tests.',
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
    { group: 'AI & LLMs', items: ['LLM agents', 'RAG', 'LangChain', 'Model Context Protocol', 'Prompt engineering', 'NLP', 'Gemini', 'Groq'] },
    { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Quantization & pruning'] },
    { group: 'Data engineering', items: ['Apache Spark', 'Kafka', 'Airflow', 'dbt', 'ETL/ELT pipelines'] },
    { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Supabase', 'Redis'] },
    { group: 'Full stack', items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Flask', 'REST APIs', 'Electron'] },
    { group: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Azure', 'Docker', 'GitHub Actions', 'CI/CD', 'Linux'] },
    { group: 'Visualization', items: ['Tableau', 'Power BI', 'Plotly', 'Matplotlib', 'Streamlit'] },
  ],
  resume: undefined as string | undefined,
  email: 'vijaysaichigullapally1@gmail.com' as string | undefined,
  // A transparent cut-out of the supplied studio headshot; its intrinsic size reserves the frame before it loads.
  // Give a replacement image a new file name: the image optimizer and CDN cache by URL and would keep serving the old one.
  portrait: { src: '/portrait-cutout.webp', alt: 'Portrait of Vijay Sai Chigullapally', width: 700, height: 667 } as { src: string; alt: string; width: number; height: number } | undefined,
};
/** Shown in the home-page strip and given to the guide, so a figure the visitor sees is one the guide can cite. */
export const homeHighlights: readonly { value: number; decimals: number; suffix?: string; label: string; source: string }[] = [
  { value: 6.3, decimals: 1, suffix: '×', label: 'higher paid-message conversion', source: 'NovaChat · Human Review vs AI-only' },
  { value: 2.9, decimals: 1, suffix: 'M', label: 'AI-written messages delivered', source: 'NovaChat · Mass Messages' },
  { value: 98.2, decimals: 1, suffix: '%', label: 'recall on chest X-rays', source: 'PneumoNet · ResNet50' },
  { value: 4.0, decimals: 1, label: 'GPA, MS Computer Science', source: 'University of North Texas' },
];
export const projects = [
  { id: 'megatron', title: 'Megatron', roles: ['fullstack', 'ai'], category: 'Developer tools', summary: 'A local-first control center for Claude Code skills, plugins, and usage.', stack: ['Electron', 'React', 'TypeScript', 'SQLite'], source: 'https://github.com/Megatron-HQ/Megatron', website: 'https://getmegatron.app/', metric: { value: '320', label: 'release downloads across 10 releases' }, role: 'Vijay designed and built most of Megatron (about 58% of its commits, with one co-contributor) and built its landing site, getmegatron.app, entirely himself. It has shipped 10 releases, v0.1.0 to v0.6.1, with 320 release downloads. Megatron parses Claude Code session transcripts to estimate token use per tool and flag unused MCP schema context, and its scanner lints skills across global, project and plugin sources with an embedded SQLite cache. The getmegatron.app site embeds the real React renderer in an isolated iframe with session-only sample data and origin-validated messaging, backed by cross-platform CI with 66 documented regression tests, 125 responsive screenshots and pixel-identical comparisons across 30 reference captures.', sections: [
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
  { id: 'f1-rag', title: 'F1 Regulations RAG', roles: ['ai'], category: 'Applied AI', summary: 'A document-retrieval assistant for exploring Formula 1 technical regulations with supporting context.', stack: ['Python', 'Gemini', 'ChromaDB'], source: 'https://github.com/vijaysai1102/2026_F1_Spec_RAG_Agent', metric: { value: 'Top 10', label: 'regulation chunks retrieved per answer' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'Why I built it', body: 'The 2026 FIA Formula 1 Technical Regulations run to about 180 pages, and I kept scrolling through the PDF to answer one technical question at a time. So I built an agent that answers from the regulations themselves and cites the article each answer comes from.' },
    { heading: 'How retrieval works', body: 'An ingestion script splits the regulation PDF into overlapping chunks, embeds them with all-MiniLM-L6-v2, and stores them in ChromaDB. Each question retrieves the ten most similar chunks, and Gemini answers from that context with article numbers as citations, falling back to page references. It runs as a terminal CLI and as a Streamlit web app.' },
    { heading: 'Keeping sources separate', body: 'Regulation text, live web results, and the model’s general knowledge are different kinds of evidence, so the agent keeps them apart. A separate up-to-date skill can pull web snippets with source URLs for current-information questions, and when the retrieved passages are not enough, the prompt allows general knowledge only when it is labeled as such.' },
    { heading: 'Limits and next steps', body: 'Retrieve-then-generate narrows the search, but it does not guarantee every citation is right, so answers should be checked against the cited article. Ingestion expects a local copy of the PDF. Next, I want to compare regulations across seasons and highlight what changed between spec versions.' },
  ] },
  { id: 'living-campus', title: 'Living Campus', roles: ['ai'], category: 'Conversational AI', summary: 'A simulated campus where AI characters carry memories, changing relationships, and consequences from one conversation to the next.', stack: ['Python', 'Streamlit', 'Groq', 'SQLite'], source: 'https://github.com/vijaysai1102/Living-Campus', website: 'https://vijaysai1102-ai-npc-agent-app-fjs6j1.streamlit.app/', metric: { value: '3', label: 'characters with persistent memory' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'Why I built it', body: 'Most chatbots forget you the moment a conversation ends. I wanted to see what happens when characters remember. Living Campus is a simulated campus at a fictional Westbrook University with three AI characters (a strict professor, an overworked teaching assistant, and a chaotic student friend), each with their own memories, moods, and relationship with you.' },
    { heading: 'From a message to a state change', body: 'Before every reply, the app assembles the character’s identity, current emotion, relationship scores, the five most relevant memories, campus context, and the last eight messages, then calls a Groq-hosted model (configurable; the current default is a Qwen model, after starting on Llama 3.1). The structured response carries the reply plus changes to emotion, relationships, and memory, which Python normalizes, bounds, and saves in SQLite. Six emotions and four relationship dimensions (trust, friendship, hostility, and respect) evolve with every message, and memory selection weighs importance, recency, type, and keyword overlap instead of replaying the latest messages.' },
    { heading: 'A campus that moves on its own', body: 'A simulated clock and schedules decide who is available. Gossip travels between characters through delayed, rule-based sharing without extra model calls, and authored JSON defines secrets, favors, and story arcs that the journal and semester recap reflect. Campus knowledge comes from lightweight keyword-and-tag retrieval over JSON, filtered by character and week, rather than a vector database.' },
    { heading: 'Limits and next steps', body: 'State is keyed by character, so this version is not built for isolated multi-user accounts, and remembered details are only as reliable as the model’s structured output. Next on my list: more characters, richer world-building, voice, and a multiplayer mode where your actions change how characters treat other players.' },
  ] },
].map(parseProject);

export const getProject = (id: string) => projects.find(project => project.id === id);
export const additionalWork = [
  { id: 'pneumonet', title: 'PneumoNet', roles: ['ml'], category: 'Machine learning',
    summary: 'Pneumonia detection from chest X-rays: a fine-tuned ResNet50 compared against a from-scratch CNN, explained with Grad-CAM, SHAP and LIME, and deployed as a live demo.',
    stack: ['PyTorch', 'ResNet50', 'Grad-CAM', 'Gradio'], source: 'https://github.com/vijaysai1102/Biomedical_Image_Classifier', website: 'https://huggingface.co/spaces/Vijaysai16/pneumonet',
    metric: { value: '98.2%', label: 'recall, 92–93% test accuracy' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. The README reports the fine-tuned ResNet50 at 92–93% test accuracy, 90.5% precision, 98.2% recall, 94.2% F1 and about 0.975 ROC-AUC, against 74–75% accuracy for the CNN baseline, on the Kaggle chest X-ray dataset (5,216 training and 624 test images). Images were preprocessed with Apache Spark and the model is served live on Hugging Face Spaces.', sections: [] },
  { id: 'silver-predictor', title: 'Silver Predictor', roles: ['ml', 'ai'], category: 'Agents + ML',
    summary: 'A fully automated daily silver price forecast: five LLM specialist agents and an XGBoost ensemble combine into a prediction with a confidence interval, rebuilt every weekday on GitHub Actions.',
    stack: ['Python', 'XGBoost', 'Groq', 'GitHub Actions'], source: 'https://github.com/vijaysai1102/silver-predictor', website: 'https://vijaysai1102.github.io/silver-predictor/',
    metric: { value: '5', label: 'LLM agents plus an XGBoost anchor, nightly' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. Its published two-year walk-forward backtest over 556 predictions reports 52.2% directional accuracy against a 50% naive baseline and a mean absolute error of $1.08, slightly behind the naive baseline’s $1.077; its 80% confidence interval covered about 71% of outcomes. It is educational only, not financial advice.', sections: [] },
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
