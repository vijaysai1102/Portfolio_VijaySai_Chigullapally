import { parseProject, publicUrl, type Credential, type Experience } from './model';

export const profile = {
  name: 'Vijay Sai Chigullapally', shortName: 'Vijay Sai', role: 'AI Full Stack Engineer',
  availability: 'Open to ML, AI and full-stack roles',
  github: publicUrl('https://github.com/vijaysai1102'),
  linkedin: publicUrl('https://www.linkedin.com/in/vijay-sai-chigullapally-63558521b/'),
  experience: [
    { organization: 'NovaChat AI', title: 'AI Full Stack Engineer', period: 'Oct 2026 – Present', location: 'Remote', highlights: [
      'Shipped 265 merged pull requests in eight weeks across a Python backend and a TypeScript/Next.js dashboard for an AI chat platform serving 700+ Fanvue creators.',
      'Built Mass Messages V1 end to end: scheduled, AI-written fan messages adopted by 29 creators, delivering about 2.9M messages across 4,400+ automated runs and growing from 3 to about 1,460 runs a week in five weeks.',
      'Built the Human Review console where reviewers supervise AI conversations, with AI-drafted replies, translation and named reviewer accounts, covering 44 creator accounts.',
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
    { group: 'AI & LLMs', items: ['LLM agents', 'RAG', 'LangChain', 'Gemini', 'Groq', 'Model Context Protocol'] },
    { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Quantization & pruning', 'MLOps'] },
    { group: 'Data engineering', items: ['Spark', 'Kafka', 'Snowflake', 'BigQuery', 'Airflow', 'dbt', 'SQL'] },
    { group: 'Full stack', items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Electron', 'Postgres', 'Redis', 'Docker'] },
  ],
  resume: undefined as string | undefined,
  email: 'vijaysaichigullapally1@gmail.com' as string | undefined,
  portrait: undefined as { src: string; alt: string } | undefined,
};
export const projects = [
  { id: 'megatron', title: 'Megatron', category: 'Developer tools', summary: 'A local-first control center for Claude Code skills, plugins, and usage.', stack: ['Electron', 'React', 'TypeScript', 'SQLite'], source: 'https://github.com/Megatron-HQ/Megatron', website: 'https://getmegatron.app/', metric: { value: '320', label: 'release downloads across 10 releases' }, role: 'Vijay designed and built most of Megatron (about 58% of its commits, with one co-contributor) and built its landing site, getmegatron.app, entirely himself. It has shipped 10 releases, v0.1.0 to v0.6.1, with 320 release downloads. Megatron parses Claude Code session transcripts to estimate token use per tool and flag unused MCP schema context, and its scanner lints skills across global, project and plugin sources with an embedded SQLite cache. The getmegatron.app site embeds the real React renderer in an isolated iframe with session-only sample data and origin-validated messaging, backed by cross-platform CI with 66 documented regression tests, 125 responsive screenshots and pixel-identical comparisons across 30 reference captures.', sections: [
    { heading: 'The problem', body: 'An expanding tool collection becomes difficult to understand. Skills live across global folders, project repositories, and plugin installations; usage history adds another layer to inspect.' },
    { heading: 'How the system fits together', body: 'A desktop interface brings inventory, skill inspection, local lint findings, and usage views together. The scanner distinguishes global, project, and plugin sources. A local index supports browsing without sending the indexed material to a model.' },
    { heading: 'Decisions that matter', body: 'Skill inspection is read-only. Existing plugin actions use the Claude CLI with scope and repository boundaries. This keeps product operations close to the tool that owns the installation rather than directly editing executable skill definitions.' },
    { heading: 'Boundaries and limitations', body: 'Marketplace indicators compare locally cached versions; they are not live marketplace checks. Usage costs are approximate API-equivalent estimates, not subscription bills. This case study is based on source review; desktop behavior has not been independently reproduced here.' },
  ] },
  { id: 'weatherscope', title: 'WeatherScope AI', category: 'Machine learning', summary: 'From weather observations to forecasting comparisons, explainability, and an exploratory dashboard.', stack: ['Python', 'scikit-learn', 'Streamlit'], source: 'https://github.com/vijaysai1102/WeatherScope-AI', metric: { value: '0.936', label: 'R² for global daily temperature (ARIMA)' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'The question', body: 'How much forecasting signal survives when weather observations are aggregated? The pipeline prepares the Global Weather Repository for comparison across temperature, humidity, and precipitation, with an exploratory Streamlit interface alongside the analysis.' },
    { heading: 'From observations to comparisons', body: 'The reviewed forecasting module constructs daily series, separates a holdout, runs statistical and tree-based models, and records predictions and metrics. The saved report describes rolling one-step-ahead evaluation over a 90-day window. These are global daily averages, not city-specific forecasts.' },
    { heading: 'What the saved report says', body: 'For global daily mean temperature, the saved report lists ARIMA MAE 0.249 °C, RMSE 0.321 °C and R² 0.936. The same report lists precipitation ARIMA R² 0.010 and negative R² for several alternatives. Weak precipitation results matter as much as the temperature result. These numbers were read from outputs/reports/REPORT.md; the pipeline was not rerun.' },
    { heading: 'Interpretation and limits', body: 'Aggregation can remove local signal and conceal regional variation. Model comparisons, explainability and the dashboard help interrogate the result, but do not establish operational forecast accuracy. Reported short-window temperature trends should not be interpreted as long-term climate conclusions.' },
  ] },
  { id: 'f1-rag', title: 'F1 Regulations RAG', category: 'Applied AI', summary: 'A document-retrieval assistant for exploring Formula 1 technical regulations with supporting context.', stack: ['Python', 'Gemini', 'ChromaDB'], source: 'https://github.com/vijaysai1102/2026_F1_Spec_RAG_Agent', metric: { value: 'Top 10', label: 'regulation chunks retrieved per answer' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'Finding the relevant passage', body: 'A technical regulation is a difficult interface to a specific question. This project explores retrieval as a way to bring a smaller set of potentially relevant passages into the answering process, alongside terminal and Streamlit interfaces.' },
    { heading: 'The retrieval path', body: 'The reviewed ingestion script reads a local regulation PDF, splits it into overlapping chunks, embeds them with all-MiniLM-L6-v2, and stores them in Chroma. The query implementation retrieves ten similar chunks and supplies their text to Gemini. The ingestion script requires the local PDF; automatic downloading is not implemented there.' },
    { heading: 'Documents and current information', body: 'The answer prompt requests article references, with page references as a fallback. A separate up-to-date skill can supply web snippets and source URLs for current-information questions. Regulation evidence, live web evidence, and general model knowledge are different sources and should be identified separately.' },
    { heading: 'What the source review establishes', body: 'The implementation establishes a retrieve-then-generate flow, not a guarantee that every generated citation is correct. Its prompt allows labeled general knowledge when retrieved context is insufficient. No live regulatory answer was reproduced for this source review, so no technical rule or article citation is presented here as a verified answer.' },
  ] },
  { id: 'living-campus', title: 'Living Campus', category: 'Conversational AI', summary: 'A simulated campus where AI characters carry memories, changing relationships, and consequences from one conversation to the next.', stack: ['Python', 'Streamlit', 'Groq', 'SQLite'], source: 'https://github.com/vijaysai1102/Living-Campus', website: 'https://vijaysai1102-ai-npc-agent-app-fjs6j1.streamlit.app/', metric: { value: '3', label: 'characters with persistent memory' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [
    { heading: 'A conversation with a past', body: 'What changes when a character remembers more than the last message? Living Campus explores that question in a fictional Westbrook University, with a professor, a teaching assistant, and a student friend. Conversations take place inside a shared simulated world with character-specific memories, emotions, and relationships.' },
    { heading: 'From a message to a state change', body: 'The Streamlit chat loop assembles identity, current mood, relationship scores, relevant memories, campus context, and recent dialogue before calling Groq. Its structured response includes a reply, emotion and relationship changes, and memory information. Python modules normalize the response, bound the state values, and persist memories, chat history, and character state in SQLite. Memory selection combines importance, recency, memory type, and keyword overlap rather than simply replaying the latest messages.' },
    { heading: 'A campus that moves between conversations', body: 'A simulated clock and schedules determine who is available. Delayed, rule-based gossip lets shareable facts travel between characters without an extra model call. Authored JSON defines secrets, favors, and story arcs; the journal and semester recap reflect recorded state. Campus retrieval filters JSON context by character relevance and simulated week, then ranks keyword and tag matches. It is lightweight retrieval, not an embedding or vector-database pipeline.' },
    { heading: 'What this prototype establishes', body: 'The reviewed source connects generated dialogue to persistent state and authored simulation rules. It does not establish human-like emotions, reliable factual memory, measured engagement, or autonomous social behavior. SQLite state is keyed by character, so this review does not claim isolated multi-user accounts or production-scale persistence. The configured Groq model can be overridden; the legacy gemini_client.py filename does not mean this version uses Gemini. The app link resolved during review, but no live conversation, model quality benchmark, or full-semester playthrough was reproduced here.' },
  ] },
].map(parseProject);

export const getProject = (id: string) => projects.find(project => project.id === id);
export const additionalWork = [
  { id: 'pneumonet', title: 'PneumoNet', category: 'Machine learning',
    summary: 'Pneumonia detection from chest X-rays: a fine-tuned ResNet50 compared against a from-scratch CNN, explained with Grad-CAM, SHAP and LIME, and deployed as a live demo.',
    stack: ['PyTorch', 'ResNet50', 'Grad-CAM', 'Gradio'], source: 'https://github.com/vijaysai1102/Biomedical_Image_Classifier', website: 'https://huggingface.co/spaces/Vijaysai16/pneumonet',
    metric: { value: '98.2%', label: 'recall, 92–93% test accuracy' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. The README reports the fine-tuned ResNet50 at 92–93% test accuracy, 90.5% precision, 98.2% recall, 94.2% F1 and about 0.975 ROC-AUC, against 74–75% accuracy for the CNN baseline, on the Kaggle chest X-ray dataset (5,216 training and 624 test images). Images were preprocessed with Apache Spark and the model is served live on Hugging Face Spaces.', sections: [] },
  { id: 'silver-predictor', title: 'Silver Predictor', category: 'Agents + ML',
    summary: 'A fully automated daily silver price forecast: five LLM specialist agents and an XGBoost ensemble combine into a prediction with a confidence interval, rebuilt every weekday on GitHub Actions.',
    stack: ['Python', 'XGBoost', 'Groq', 'GitHub Actions'], source: 'https://github.com/vijaysai1102/silver-predictor', website: 'https://vijaysai1102.github.io/silver-predictor/',
    metric: { value: '5', label: 'LLM agents plus an XGBoost anchor, nightly' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub. Its two-year walk-forward backtest over 556 predictions reports 52.2% directional accuracy against a 50% naive baseline, a mean absolute error of $1.08, and about 80% coverage for its 80% confidence interval. It is educational only, not financial advice.', sections: [] },
  { id: 'newgrad-job-scanner', title: 'New-grad Job Scanner', category: 'Data + agents',
    summary: 'An agent skill that finds genuinely new early-career data, ML, AI and software roles by reading each ATS’s own first-published date and screening level from the posting body.',
    stack: ['Python', 'ATS APIs', 'Agent skills'], source: 'https://github.com/vijaysai1102/newgrad-job-scanner',
    metric: { value: '85k+', label: 'live postings across ~1,300 job boards per run' }, role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [] },
  { id: 'pingback', title: 'PingBack', category: 'Developer tools',
    summary: 'Local notifications when Claude Code needs attention, with Windows and macOS platform adapters. Published on npm as pingback-cli.',
    stack: ['TypeScript', 'CLI', 'Native notifications'], source: 'https://github.com/vijaysai1102/PingBack', role: 'Vijay designed and built this project; it is a personal repository on his GitHub.', sections: [] },
].map(parseProject);
export const publicSources = [
  { id: 'profile', title: 'About Vijay', url: '/#about' },
  ...[...projects, ...additionalWork].map(project => ({ id: project.id, title: project.title, url: project.sections.length ? `/projects/${project.id}` : project.source })),
];
