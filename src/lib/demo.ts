// Fictional sample data for the Megatron explorer. The layout mirrors the real desktop app; no row comes
// from a real machine, so the names, counts and usage here must never be read as Vijay's own records.
export const demoViews = ['skills', 'plugins', 'mcp', 'usage'] as const;
export type DemoView = typeof demoViews[number];
export const DEMO_VIEW_LABELS: Record<DemoView, string> = { skills: 'Skills', plugins: 'Plugins', mcp: 'MCP servers', usage: 'Usage' };
export const DEFAULT_DEMO_VIEW: DemoView = 'skills';
// The explorer used to open on an "overview" view; old links and guide answers keep landing on Skills.
const LEGACY_VIEW_ALIASES: Record<string, DemoView> = { overview: 'skills' };
/** Every #demo-… fragment that must exist as a scroll target, including legacy aliases. */
export const demoFragmentNames: readonly string[] = [...demoViews, ...Object.keys(LEGACY_VIEW_ALIASES)];

export function isDemoView(value: unknown): value is DemoView { return demoViews.some(view => view === value); }
export function demoViewFromHash(hash: string): DemoView | undefined {
  const value = /^#demo-([a-z]+)$/.exec(hash)?.[1];
  if (value === undefined) return undefined;
  if (isDemoView(value)) return value;
  // Own-property check: "#demo-constructor" must not resolve through Object.prototype.
  return Object.hasOwn(LEGACY_VIEW_ALIASES, value) ? LEGACY_VIEW_ALIASES[value] : undefined;
}

/** Keeps rows whose text fields contain the query, ignoring case and surrounding spaces. */
export function filterDemo<Row extends object>(rows: readonly Row[], query: string): Row[] {
  const search = query.trim().toLowerCase();
  if (!search) return [...rows];
  return rows.filter(row => Object.values(row).some(value => typeof value === 'string' && value.toLowerCase().includes(search)));
}

export type SkillSourceKind = 'global' | 'project' | 'plugin';
export type SampleSkill = { name: string; status: 'Valid' | 'Invalid'; sourceKind: SkillSourceKind; source: string; description: string; tokens: number; uses: number };
export type PluginScope = 'User' | 'Project' | 'Local';
export type SamplePlugin = { name: string; repository: string; version: string; scope: PluginScope; skills: number; status: 'Enabled' | 'Disabled' | 'Unknown' };

export const sampleSkills: readonly SampleSkill[] = [
  { name: 'code-review', status: 'Valid', sourceKind: 'global', source: 'global', description: 'Inspect a proposed change for correctness bugs before it merges.', tokens: 212, uses: 14 },
  { name: 'commit-message', status: 'Valid', sourceKind: 'global', source: 'global', description: 'Draft a conventional commit message from the staged diff.', tokens: 96, uses: 31 },
  { name: 'test-first', status: 'Valid', sourceKind: 'global', source: 'global', description: 'Write a failing behavioural test before changing application logic.', tokens: 148, uses: 9 },
  { name: 'plan-review', status: 'Valid', sourceKind: 'global', source: 'global', description: 'Stress-test an implementation plan with pointed questions.', tokens: 80, uses: 0 },
  { name: 'release-notes', status: 'Valid', sourceKind: 'project', source: 'atlas-web', description: 'Summarise merged pull requests into user-facing release notes.', tokens: 134, uses: 4 },
  { name: 'schema-check', status: 'Invalid', sourceKind: 'project', source: 'atlas-api', description: 'Frontmatter is missing a description, so the skill cannot load.', tokens: 0, uses: 0 },
  { name: 'api-contract', status: 'Valid', sourceKind: 'project', source: 'atlas-api', description: 'Compare a route handler against its published request contract.', tokens: 187, uses: 2 },
  { name: 'visual-check', status: 'Valid', sourceKind: 'plugin', source: 'ui-toolkit', description: 'Open the running site and verify a layout at several widths.', tokens: 241, uses: 7 },
  { name: 'docs-writer', status: 'Valid', sourceKind: 'plugin', source: 'ui-toolkit', description: 'Turn a finished change into a short, plain-language guide.', tokens: 119, uses: 0 },
];

export const samplePlugins: readonly SamplePlugin[] = [
  { name: 'ui-toolkit', repository: 'User', version: '2.4.0', scope: 'User', skills: 2, status: 'Enabled' },
  { name: 'commit-helpers', repository: 'atlas-web', version: '1.0.1', scope: 'Local', skills: 0, status: 'Unknown' },
  { name: 'browser-tests', repository: 'atlas-web', version: 'fd30cee', scope: 'Project', skills: 0, status: 'Unknown' },
  { name: 'typescript-lsp', repository: 'User', version: '1.0.0', scope: 'User', skills: 0, status: 'Enabled' },
  { name: 'typescript-lsp', repository: 'atlas-api', version: '1.0.0', scope: 'Project', skills: 0, status: 'Unknown' },
  { name: 'style-guard', repository: 'User', version: '0.9.2', scope: 'User', skills: 1, status: 'Disabled' },
];

export const SKILL_SECTIONS = [
  { id: 'all', label: 'All Skills' },
  { id: 'global', label: 'Global' },
  { id: 'project', label: 'Projects' },
  { id: 'plugin', label: 'Plugin' },
] as const;
export type SkillSection = typeof SKILL_SECTIONS[number]['id'];
export function skillsInSection(section: SkillSection): SampleSkill[] {
  return sampleSkills.filter(skill => section === 'all' || skill.sourceKind === section);
}

export const PLUGIN_SECTIONS = [
  { id: 'all', label: 'All Plugins' },
  { id: 'User', label: 'User' },
  { id: 'Project', label: 'Projects' },
] as const;
export type PluginSection = typeof PLUGIN_SECTIONS[number]['id'];
export function pluginsInSection(section: PluginSection): SamplePlugin[] {
  // Local installs belong to a project folder, so the Projects section lists them too.
  return samplePlugins.filter(plugin => section === 'all' || (section === 'User' ? plugin.scope === 'User' : plugin.scope !== 'User'));
}

export type McpSource = 'User' | 'Project' | 'Plugin' | 'claude.ai' | 'Observed';
// Connection states use the wording of the app's live check (`claude mcp list`), as shown in its MCP table.
export type McpConnection = 'Connected' | 'Needs sign-in' | 'Failed' | 'Tools failed' | 'Pending approval' | 'Disabled' | 'Not configured';
export type SampleMcpServer = { name: string; source: McpSource; transport: 'stdio' | 'http' | 'sse' | '–'; calls: number; connection: McpConnection; status: 'OK' | 'Shadowed' };

export const sampleMcpServers: readonly SampleMcpServer[] = [
  { name: 'browser-control', source: 'Observed', transport: '–', calls: 1240, connection: 'Connected', status: 'OK' },
  { name: 'claude.ai Calendar', source: 'claude.ai', transport: '–', calls: 12, connection: 'Needs sign-in', status: 'OK' },
  { name: 'claude.ai Docs', source: 'claude.ai', transport: '–', calls: 36, connection: 'Connected', status: 'OK' },
  { name: 'claude.ai Drive', source: 'claude.ai', transport: '–', calls: 4, connection: 'Pending approval', status: 'OK' },
  { name: 'claude.ai Tracker', source: 'claude.ai', transport: '–', calls: 0, connection: 'Not configured', status: 'OK' },
  { name: 'docs-search', source: 'User', transport: 'http', calls: 318, connection: 'Connected', status: 'OK' },
  { name: 'filesystem', source: 'User', transport: 'stdio', calls: 87, connection: 'Tools failed', status: 'OK' },
  { name: 'postgres', source: 'Project', transport: 'stdio', calls: 142, connection: 'Failed', status: 'OK' },
  { name: 'docs-search', source: 'Project', transport: 'sse', calls: 0, connection: 'Disabled', status: 'Shadowed' },
  { name: 'plugin:ui-toolkit:preview', source: 'Plugin', transport: 'stdio', calls: 0, connection: 'Needs sign-in', status: 'OK' },
];

export const MCP_SECTIONS = [
  { id: 'all', label: 'All servers' },
  { id: 'User', label: 'User' },
  { id: 'Project', label: 'Projects' },
  { id: 'Plugin', label: 'Plugins' },
  { id: 'claude.ai', label: 'claude.ai' },
  { id: 'Observed', label: 'Observed' },
] as const;
export type McpSection = typeof MCP_SECTIONS[number]['id'];
export function mcpServersInSection(section: McpSection): SampleMcpServer[] {
  return sampleMcpServers.filter(server => section === 'all' || server.source === section);
}

/** Sums the estimated tokens that valid skills keep resident in every session. */
export function residentSkillTokens(skills: readonly SampleSkill[] = sampleSkills): number {
  return skills.reduce((total, skill) => total + (skill.status === 'Valid' ? skill.tokens : 0), 0);
}

export const usageRanges = ['24h', '7d', '30d'] as const;
export type UsageRange = typeof usageRanges[number];
export const USAGE_RANGE_LABELS: Record<UsageRange, string> = { '24h': '24 hours', '7d': '7 days', '30d': '30 days' };
// The app's eight usage panels, in its order; only Activity is built in the sample.
export const USAGE_SECTIONS = ['Activity', 'History', 'Tokens', 'Cost', 'Models', 'Skills', 'MCP servers', 'Resident tax'] as const;

// Prompts per day for the last 30 days (oldest first) and per hour for the last day. Zeros are quiet days.
const PROMPTS_BY_DAY = [0, 22, 14, 38, 45, 9, 0, 0, 18, 7, 26, 31, 0, 0, 52, 4, 0, 28, 17, 0, 0, 6, 12, 41, 19, 24, 0, 0, 35, 11] as const;
const PROMPTS_BY_HOUR = [0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 5, 2, 0, 1, 4, 6, 3, 2, 0, 0, 1, 2, 0, 0] as const;
const PROMPTS_PER_SESSION = 18;
const DAYS_IN_RANGE: Record<Exclude<UsageRange, '24h'>, number> = { '7d': 7, '30d': 30 };

export type UsageBar = { label: string; prompts: number };
export type UsageSummary = { activeDays: number; sessions: number; prompts: number; bars: UsageBar[]; axis: string[] };

export function usageSummary(range: UsageRange): UsageSummary {
  if (range === '24h') {
    const bars = PROMPTS_BY_HOUR.map((prompts, hour) => ({ label: `${String(hour).padStart(2, '0')}:00`, prompts }));
    return { ...totals(bars), activeDays: 1, bars, axis: ['00:00', '06:00', '12:00', '18:00'] };
  }
  const days = DAYS_IN_RANGE[range];
  const bars = PROMPTS_BY_DAY.slice(-days).map((prompts, index) => ({ label: `${days - index} days ago`, prompts }));
  bars[bars.length - 1] = { ...bars[bars.length - 1], label: 'Today' };
  return { ...totals(bars), bars, axis: range === '7d' ? ['7 days ago', 'Today'] : ['30 days ago', '20 days ago', '10 days ago', 'Today'] };
}

function totals(bars: readonly UsageBar[]) {
  const active = bars.filter(bar => bar.prompts > 0);
  return {
    activeDays: active.length,
    prompts: active.reduce((sum, bar) => sum + bar.prompts, 0),
    sessions: active.reduce((sum, bar) => sum + Math.ceil(bar.prompts / PROMPTS_PER_SESSION), 0),
  };
}

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const HEAT_LEVELS = 5;
const WORKDAY_HOURS = { start: 9, end: 18 };

/** Returns a 7×24 grid of activity levels (0 = none, 4 = busiest) shaped like a working week. */
export function activityHeatmap(): number[][] {
  return WEEKDAYS.map((_, day) => Array.from({ length: 24 }, (__, hour) => heatLevel(day, hour)));
}

function heatLevel(day: number, hour: number): number {
  const weekend = day >= 5;
  const working = hour >= WORKDAY_HOURS.start && hour < WORKDAY_HOURS.end;
  const evening = hour >= 20 && hour < 23;
  // A fixed arithmetic pattern stands in for randomness so server and client render the same cells.
  const variation = (day * 7 + hour * 3) % 5;
  const base = working ? (weekend ? 1 : 3) : evening ? 1 : 0;
  if (base === 0) return 0;
  return Math.max(0, Math.min(HEAT_LEVELS - 1, base + (variation === 0 ? 1 : variation === 4 ? -1 : 0)));
}

/** Plain-language description of each sample view for the AI guide's grounding. */
export const demoGuideSummary: Record<DemoView, string> = {
  skills: `Skills view: a table of fictional skills with status, source, description, estimated tokens and uses, filterable by Global, Projects and Plugin. Sample skills: ${sampleSkills.map(skill => skill.name).join(', ')}.`,
  plugins: `Plugins view: a table of fictional Claude Code plugins with repository, version, scope, skill count and enabled status. Sample plugins: ${[...new Set(samplePlugins.map(plugin => plugin.name))].join(', ')}.`,
  mcp: `MCP servers view: a table of fictional MCP servers with source (User, Project, Plugin, claude.ai or Observed from tool calls), transport, calls, connection state and status. Sample servers: ${[...new Set(sampleMcpServers.map(server => server.name))].join(', ')}. Checking connections and adding servers are real app actions that the sample does not perform.`,
  usage: 'Usage view: a fictional Activity panel with active days, sessions and prompts for 24 hours, 7 days or 30 days, a prompts-by-day bar chart and a time-of-day heatmap. History, Tokens, Cost, Models, Skills, MCP servers and Resident tax exist in the real app but are not part of the sample.',
};
