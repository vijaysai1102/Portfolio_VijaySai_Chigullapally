'use client';
import { useId, useRef, useState, type ReactNode } from 'react';
import {
  activityHeatmap, DEFAULT_DEMO_VIEW, demoFragmentNames, filterDemo, MCP_SECTIONS, mcpServersInSection, PLUGIN_SECTIONS, pluginsInSection, residentSkillTokens,
  SKILL_SECTIONS, skillsInSection, USAGE_RANGE_LABELS, usageRanges, USAGE_SECTIONS, usageSummary, WEEKDAYS,
  type DemoView, type McpSection, type PluginSection, type SampleMcpServer, type SamplePlugin, type SampleSkill, type SkillSection, type UsageRange,
} from '@/lib/demo';
import {
  ActivityIcon, AlertCircleIcon, AlertTriangleIcon, CheckCircleIcon, ClockIcon, CloudIcon, FolderIcon, GlobeIcon, HelpCircleIcon, KeyIcon, ListIcon,
  MegatronMark, PlugIcon, PluginsIcon, PlusIcon, PowerIcon, RadarIcon, RefreshIcon, SearchIcon, SettingsIcon, SkillsIcon, SparkIcon, UsageIcon, UserIcon, XCircleIcon,
} from './megatron-demo-icons';
import { Eyebrow } from './primitives';
import { setDemoView, useDemoView } from './use-demo-view';

const DEFAULT_RANGE: UsageRange = '30d';
const SEARCH_MAX_LENGTH = 100;
const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text';
const RAIL_ITEMS: { view: DemoView; label: string; Icon: typeof SkillsIcon }[] = [
  { view: 'skills', label: 'Skills', Icon: SkillsIcon },
  { view: 'plugins', label: 'Plugins', Icon: PluginsIcon },
  { view: 'mcp', label: 'MCP', Icon: PlugIcon },
  { view: 'usage', label: 'Usage', Icon: UsageIcon },
];
// Heat cells darken with activity using the foreground token, so both themes keep the app's grayscale look.
const HEAT_CELL_CLASSES = ['bg-surface', 'bg-fg/15', 'bg-fg/35', 'bg-fg/65', 'bg-fg/90'];
const numberFormat = new Intl.NumberFormat('en-US');

type Filters = { view: DemoView; query: string; skillSection: SkillSection; pluginSection: PluginSection; mcpSection: McpSection };
const filtersFor = (view: DemoView): Filters => ({ view, query: '', skillSection: 'all', pluginSection: 'all', mcpSection: 'all' });

type SurfaceProps = { view: DemoView; filters: Filters; range: UsageRange; onView: (view: DemoView) => void; onFilters: (patch: Partial<Filters>) => void; onRange: (range: UsageRange) => void };

function Rail({ view, onView }: Pick<SurfaceProps, 'view' | 'onView'>) {
  return <nav aria-label="Sample explorer views" className="flex gap-1 border-b border-border p-2 md:flex-col md:items-center md:border-b-0 md:border-r md:py-3">
    {RAIL_ITEMS.map(({ view: item, label, Icon }) => <button key={item} type="button" aria-pressed={item === view} title={label} onClick={() => onView(item)}
      className={`flex min-h-12 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[11px] text-muted transition-colors hover:bg-surface-2 hover:text-fg aria-pressed:bg-surface-2 aria-pressed:text-fg motion-reduce:transition-none md:size-10 md:min-h-0 md:flex-none md:flex-row md:px-0 ${FOCUS_RING}`}>
      <Icon width={18} height={18} /><span className="md:sr-only">{label}</span>
    </button>)}
    <span className="mt-auto hidden size-10 items-center justify-center text-faint md:flex" title="Settings are not part of the sample"><SettingsIcon width={18} height={18} /></span>
  </nav>;
}

function SidebarButton({ active, onClick, icon, label, count }: { active: boolean; onClick: () => void; icon: ReactNode; label: string; count?: number }) {
  return <button type="button" aria-pressed={active} onClick={onClick}
    className={`flex min-h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-[14px] text-fg transition-colors hover:bg-surface-2 aria-pressed:bg-accent aria-pressed:text-accent-ink motion-reduce:transition-none md:w-full ${FOCUS_RING}`}>
    {icon}<span className="flex-1 whitespace-nowrap">{label}</span>
    {count !== undefined && <span className="rounded-md bg-surface-2 px-1.5 font-mono text-[11px] text-muted">{count}</span>}
  </button>;
}

const SKILL_SECTION_ICONS: Record<SkillSection, ReactNode> = { all: <ListIcon />, global: <GlobeIcon />, project: <FolderIcon />, plugin: <PluginsIcon /> };
const PLUGIN_SECTION_ICONS: Record<PluginSection, ReactNode> = { all: <ListIcon />, User: <UserIcon />, Project: <FolderIcon /> };
const MCP_SECTION_ICONS: Record<McpSection, ReactNode> = { all: <ListIcon />, User: <UserIcon />, Project: <FolderIcon />, Plugin: <PluginsIcon />, 'claude.ai': <CloudIcon />, Observed: <RadarIcon /> };
const SECTION_GROUP_LABELS: Record<DemoView, string> = { skills: 'Skill sources', plugins: 'Plugin sources', mcp: 'MCP server sources', usage: 'Usage sections' };

function Sidebar({ view, filters, onFilters }: Pick<SurfaceProps, 'view' | 'filters' | 'onFilters'>) {
  const sections = view === 'skills'
    ? SKILL_SECTIONS.map(section => <SidebarButton key={section.id} active={filters.skillSection === section.id} onClick={() => onFilters({ skillSection: section.id })} icon={SKILL_SECTION_ICONS[section.id]} label={section.label} count={section.id === 'all' ? undefined : skillsInSection(section.id).length} />)
    : view === 'plugins'
      ? PLUGIN_SECTIONS.map(section => <SidebarButton key={section.id} active={filters.pluginSection === section.id} onClick={() => onFilters({ pluginSection: section.id })} icon={PLUGIN_SECTION_ICONS[section.id]} label={section.label} count={section.id === 'all' ? undefined : pluginsInSection(section.id).length} />)
      : view === 'mcp'
        ? MCP_SECTIONS.map(section => <SidebarButton key={section.id} active={filters.mcpSection === section.id} onClick={() => onFilters({ mcpSection: section.id })} icon={MCP_SECTION_ICONS[section.id]} label={section.label} count={mcpServersInSection(section.id).length} />)
        : USAGE_SECTIONS.map((label, index) => index === 0
        ? <span key={label} className="flex min-h-10 shrink-0 items-center gap-2.5 rounded-lg bg-accent px-3 text-[14px] text-accent-ink md:w-full"><ActivityIcon />{label}</span>
        : <span key={label} aria-disabled="true" title="Not part of the sample" className="flex min-h-10 shrink-0 items-center gap-2.5 px-3 text-[14px] text-faint md:w-full">{label}</span>);
  return <div className="flex min-w-0 flex-col border-b border-border md:border-b-0">
    <p className="m-0 hidden items-center gap-2 px-4 pb-3 pt-5 text-[15px] font-semibold text-fg md:flex"><MegatronMark />Megatron</p>
    <div role="group" aria-label={SECTION_GROUP_LABELS[view]} className="flex gap-1 overflow-x-auto p-2 md:flex-col md:overflow-visible md:px-2.5 md:py-0">{sections}</div>
    {view === 'usage' && <p className="m-0 hidden px-4 pt-3 text-[11px] leading-snug text-faint md:block">Activity is the only usage section in this sample.</p>}
    <p className="m-0 mt-auto hidden items-center gap-2 border-t border-border px-4 py-3 font-mono text-[11px] text-muted md:flex"><span className="size-1.5 rounded-full bg-green-500" aria-hidden="true" />{numberFormat.format(residentSkillTokens())} EST. tokens</p>
  </div>;
}

function PanelHeader({ children }: { children: ReactNode }) {
  return <div className="flex min-h-14 flex-wrap items-center gap-3 border-b border-border px-4 py-2.5">{children}</div>;
}

function SearchBox({ label, placeholder, query, onQuery }: { label: string; placeholder: string; query: string; onQuery: (query: string) => void }) {
  const id = useId();
  return <div className="relative ml-auto w-full sm:w-64">
    <label htmlFor={id} className="sr-only">{label}</label>
    <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
    <input id={id} type="search" value={query} maxLength={SEARCH_MAX_LENGTH} onChange={event => onQuery(event.target.value)} placeholder={placeholder}
      className={`box-border min-h-11 w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-[16px] text-fg placeholder:text-muted sm:min-h-10 sm:text-[14px] ${FOCUS_RING}`} />
  </div>;
}

type ChipTone = 'default' | 'good' | 'warn' | 'bad';
const CHIP_ICON_TONES: Record<ChipTone, string> = {
  default: 'text-muted', good: 'text-green-600 dark:text-green-400', warn: 'text-amber-600 dark:text-amber-400', bad: 'text-red-600 dark:text-red-400',
};
function Chip({ icon, children, tone = 'default' }: { icon: ReactNode; children: ReactNode; tone?: ChipTone }) {
  const iconTone = CHIP_ICON_TONES[tone];
  return <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border px-2.5 py-1 text-[12px] font-medium text-fg"><span className={`flex ${iconTone}`}>{icon}</span>{children}</span>;
}

function EmptyRow({ columns, label, query, onClear }: { columns: number; label: string; query: string; onClear: () => void }) {
  return <tr><td colSpan={columns} className="px-4 py-10 text-center">
    <p className="m-0 mb-3 text-[14px] text-muted">No sample {label} match “{query.trim()}”.</p>
    <button type="button" onClick={onClear} className={`min-h-11 cursor-pointer rounded-lg border border-border-strong px-4 text-[14px] text-fg hover:bg-surface-2 ${FOCUS_RING}`}>Clear search</button>
  </td></tr>;
}

const TH = 'whitespace-nowrap border-b border-border px-4 py-3 text-left text-[12px] font-semibold text-muted';
const TD = 'border-b border-border px-4 py-2.5 align-middle';
const ROW = 'transition-colors hover:bg-surface-2 motion-reduce:transition-none [&:last-child>*]:border-b-0';

function sourceIcon(skill: SampleSkill) {
  return skill.sourceKind === 'global' ? <GlobeIcon width={13} height={13} /> : skill.sourceKind === 'project' ? <FolderIcon width={13} height={13} /> : <PluginsIcon width={13} height={13} />;
}

function SkillsPanel({ filters, onFilters }: { filters: Filters; onFilters: SurfaceProps['onFilters'] }) {
  const sectionSkills = skillsInSection(filters.skillSection);
  const rows = filterDemo(sectionSkills, filters.query);
  const sectionLabel = SKILL_SECTIONS.find(section => section.id === filters.skillSection)?.label;
  return <>
    <PanelHeader>
      <span className="flex items-center gap-2 text-[14px] text-muted"><SparkIcon />Claude Code</span>
      <span className="h-4 w-px bg-border" aria-hidden="true" />
      <h3 className="m-0 text-[15px] font-semibold text-fg">{sectionLabel} <span className="font-normal text-muted">· {sectionSkills.length}</span></h3>
      <SearchBox label="Search sample skills" placeholder="Search skills" query={filters.query} onQuery={query => onFilters({ query })} />
    </PanelHeader>
    <div className="overflow-x-auto" aria-live="polite">
      <table className="w-full min-w-[760px] border-collapse text-[14px]">
        <caption className="sr-only">Fictional sample skills</caption>
        <thead><tr><th scope="col" className={TH}>Name</th><th scope="col" className={TH}>Status</th><th scope="col" className={TH}>Source</th><th scope="col" className={TH}>Description</th><th scope="col" className={`${TH} text-right`}>Tokens</th><th scope="col" className={`${TH} text-right`}>Uses</th></tr></thead>
        <tbody>{rows.length ? rows.map(skill => <tr key={skill.name} className={ROW}>
          <th scope="row" className={`${TD} whitespace-nowrap text-left font-semibold text-fg`}>{skill.name}</th>
          <td className={TD}>{skill.status === 'Valid' ? <Chip tone="good" icon={<CheckCircleIcon width={13} height={13} />}>Valid</Chip> : <Chip tone="bad" icon={<AlertCircleIcon width={13} height={13} />}>Invalid</Chip>}</td>
          <td className={TD}><Chip icon={sourceIcon(skill)}>{skill.source}</Chip></td>
          <td className={`${TD} max-w-[260px] truncate text-muted`} title={skill.description}>{skill.description}</td>
          <td className={`${TD} text-right font-mono text-muted`}>{skill.tokens}</td>
          <td className={`${TD} text-right font-mono text-muted`}>{skill.uses || 'Never'}</td>
        </tr>) : <EmptyRow columns={6} label="skills" query={filters.query} onClear={() => onFilters({ query: '' })} />}</tbody>
      </table>
    </div>
  </>;
}

function pluginStatusChip(status: SamplePlugin['status']) {
  if (status === 'Enabled') return <Chip tone="good" icon={<CheckCircleIcon width={13} height={13} />}>Enabled</Chip>;
  if (status === 'Disabled') return <Chip icon={<PowerIcon width={13} height={13} />}>Disabled</Chip>;
  return <Chip icon={<HelpCircleIcon width={13} height={13} />}>Unknown</Chip>;
}

function PluginsPanel({ filters, onFilters }: { filters: Filters; onFilters: SurfaceProps['onFilters'] }) {
  const sectionPlugins = pluginsInSection(filters.pluginSection);
  const rows = filterDemo(sectionPlugins, filters.query);
  const sectionLabel = PLUGIN_SECTIONS.find(section => section.id === filters.pluginSection)?.label;
  return <>
    <PanelHeader>
      <h3 className="m-0 text-[15px] font-semibold text-fg">{sectionLabel} <span className="font-normal text-muted">· {sectionPlugins.length}</span></h3>
      <SearchBox label="Search sample plugins" placeholder="Search" query={filters.query} onQuery={query => onFilters({ query })} />
    </PanelHeader>
    <div className="overflow-x-auto" aria-live="polite">
      <table className="w-full min-w-[680px] border-collapse text-[14px]">
        <caption className="sr-only">Fictional sample plugins</caption>
        <thead><tr><th scope="col" className={TH}>Name</th><th scope="col" className={TH}>Repository</th><th scope="col" className={TH}>Version</th><th scope="col" className={TH}>Scope</th><th scope="col" className={`${TH} text-right`}>Skills</th><th scope="col" className={TH}>Status</th></tr></thead>
        <tbody>{rows.length ? rows.map(plugin => <tr key={`${plugin.name}-${plugin.repository}`} className={ROW}>
          <th scope="row" className={`${TD} whitespace-nowrap text-left font-semibold text-fg`}>{plugin.name}</th>
          <td className={`${TD} text-muted`}>{plugin.repository}</td>
          <td className={`${TD} font-mono text-fg`}>{plugin.version}</td>
          <td className={`${TD} text-muted`}>{plugin.scope}</td>
          <td className={`${TD} text-right font-mono text-muted`}>{plugin.skills}</td>
          <td className={TD}>{pluginStatusChip(plugin.status)}</td>
        </tr>) : <EmptyRow columns={6} label="plugins" query={filters.query} onClear={() => onFilters({ query: '' })} />}</tbody>
      </table>
    </div>
  </>;
}

const CHIP_ICON_SIZE = { width: 13, height: 13 };
const MCP_CONNECTION_CHIPS: Record<SampleMcpServer['connection'], { tone: ChipTone; icon: ReactNode }> = {
  'Connected': { tone: 'good', icon: <CheckCircleIcon {...CHIP_ICON_SIZE} /> },
  'Needs sign-in': { tone: 'warn', icon: <KeyIcon {...CHIP_ICON_SIZE} /> },
  'Failed': { tone: 'bad', icon: <XCircleIcon {...CHIP_ICON_SIZE} /> },
  'Tools failed': { tone: 'warn', icon: <AlertTriangleIcon {...CHIP_ICON_SIZE} /> },
  'Pending approval': { tone: 'default', icon: <ClockIcon {...CHIP_ICON_SIZE} /> },
  'Disabled': { tone: 'default', icon: <PowerIcon {...CHIP_ICON_SIZE} /> },
  'Not configured': { tone: 'default', icon: <HelpCircleIcon {...CHIP_ICON_SIZE} /> },
};
const MCP_ACTION_NOTICES = {
  check: 'Sample only: the desktop app checks connections by running Claude Code’s own “claude mcp list” after you confirm.',
  add: 'Sample only: the desktop app adds servers through Claude Code’s own CLI, never by editing config files.',
} as const;
// On phones the two actions share one row, so they drop their icons and split the width.
const HEADER_BUTTON = `inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-2 text-[12px] sm:min-h-10 sm:flex-none sm:px-3 sm:text-[13px] ${FOCUS_RING}`;
const HEADER_ICON_CLASS = 'hidden sm:block';

function McpPanel({ filters, onFilters }: { filters: Filters; onFilters: SurfaceProps['onFilters'] }) {
  const [notice, setNotice] = useState<keyof typeof MCP_ACTION_NOTICES>();
  const sectionServers = mcpServersInSection(filters.mcpSection);
  const rows = filterDemo(sectionServers, filters.query);
  const sectionLabel = filters.mcpSection === 'all' ? 'All MCP servers' : MCP_SECTIONS.find(section => section.id === filters.mcpSection)?.label;
  return <>
    <PanelHeader>
      <h3 className="m-0 text-[15px] font-semibold text-fg">{sectionLabel} <span className="font-normal text-muted">· {sectionServers.length}</span></h3>
      <span className="hidden text-[12px] text-muted xl:inline">Calls over 30 sample days</span>
      <span className="flex w-full gap-2 sm:ml-auto sm:w-auto">
        <button type="button" onClick={() => setNotice('check')} className={`${HEADER_BUTTON} border border-border text-fg hover:bg-surface-2`}><RefreshIcon className={HEADER_ICON_CLASS} />Check connections</button>
        <button type="button" onClick={() => setNotice('add')} className={`${HEADER_BUTTON} bg-accent font-medium text-accent-ink hover:brightness-95`}><PlusIcon className={HEADER_ICON_CLASS} />Add server</button>
      </span>
      <SearchBox label="Search sample MCP servers" placeholder="Search" query={filters.query} onQuery={query => onFilters({ query })} />
    </PanelHeader>
    <p role="status" className={notice ? 'm-0 border-b border-border bg-accent-soft px-4 py-2.5 text-[13px] text-fg' : 'sr-only'}>{notice ? MCP_ACTION_NOTICES[notice] : ''}</p>
    <div className="overflow-x-auto" aria-live="polite">
      <table className="w-full min-w-[720px] border-collapse text-[14px]">
        <caption className="sr-only">Fictional sample MCP servers</caption>
        <thead><tr><th scope="col" className={TH}>Name</th><th scope="col" className={TH}>Source</th><th scope="col" className={TH}>Transport</th><th scope="col" className={`${TH} text-right`}>Calls</th><th scope="col" className={TH}>Connection</th><th scope="col" className={TH}>Status</th></tr></thead>
        <tbody>{rows.length ? rows.map(server => <tr key={`${server.name}-${server.source}`} className={ROW}>
          <th scope="row" className={`${TD} whitespace-nowrap text-left font-semibold text-fg`}>{server.name}</th>
          <td className={`${TD} text-muted`}>{server.source}</td>
          <td className={`${TD} font-mono text-muted`}>{server.transport}</td>
          <td className={`${TD} text-right font-mono text-fg`}>{server.calls ? numberFormat.format(server.calls) : '–'}</td>
          <td className={TD}><Chip tone={MCP_CONNECTION_CHIPS[server.connection].tone} icon={MCP_CONNECTION_CHIPS[server.connection].icon}>{server.connection}</Chip></td>
          <td className={TD}>{server.status === 'OK'
            ? <Chip tone="good" icon={<CheckCircleIcon {...CHIP_ICON_SIZE} />}>OK</Chip>
            : <span title="A higher-precedence scope declares a server with the same name"><Chip icon={<AlertCircleIcon {...CHIP_ICON_SIZE} />}>Shadowed</Chip></span>}</td>
        </tr>) : <EmptyRow columns={6} label="MCP servers" query={filters.query} onClear={() => onFilters({ query: '' })} />}</tbody>
      </table>
    </div>
  </>;
}

function RangeTabs({ range, onRange }: { range: UsageRange; onRange: (range: UsageRange) => void }) {
  return <div role="group" aria-label="Sample time range" className="ml-auto flex rounded-lg border border-border p-0.5">
    {usageRanges.map(item => <button key={item} type="button" aria-pressed={item === range} onClick={() => onRange(item)}
      className={`min-h-9 cursor-pointer rounded-md px-3 text-[13px] text-muted hover:text-fg aria-pressed:bg-surface-2 aria-pressed:text-fg ${FOCUS_RING}`}>{USAGE_RANGE_LABELS[item]}</button>)}
  </div>;
}

function Stat({ value, label }: { value: number; label: string }) {
  return <div className="border-border pr-4 sm:pr-8 [&+&]:border-l [&+&]:pl-4 sm:[&+&]:pl-8">
    <p className="m-0 text-[26px] font-medium sm:text-[32px] leading-none tracking-tight text-fg">{numberFormat.format(value)}</p>
    <p className="m-0 mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">{label}</p>
  </div>;
}

function PromptBars({ range }: { range: UsageRange }) {
  const { bars, axis } = usageSummary(range);
  const peak = Math.max(...bars.map(bar => bar.prompts));
  const busiest = bars.find(bar => bar.prompts === peak);
  return <figure className="m-0">
    <figcaption className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">{range === '24h' ? 'By hour' : 'By day'}</figcaption>
    <div role="img" aria-label={`Bar chart of fictional prompts ${range === '24h' ? 'per hour' : 'per day'}; the busiest was ${busiest?.label.toLowerCase()} with ${peak} prompts.`} className="flex h-24 items-end gap-[3px]">
      {bars.map(bar => <span key={bar.label} className={`flex h-full flex-1 items-end ${bar.prompts ? '' : 'bg-surface-2'}`}>
        {bar.prompts > 0 && <span className="w-full bg-fg" style={{ height: `${Math.max(4, (bar.prompts / peak) * 100)}%` }} />}
      </span>)}
    </div>
    <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted" aria-hidden="true">{axis.map((tick, index) => <span key={tick} className={`whitespace-nowrap ${index > 0 && index < axis.length - 1 ? 'hidden sm:inline' : ''}`}>{tick}</span>)}</div>
  </figure>;
}

function Heatmap() {
  const grid = activityHeatmap();
  const hourTotals = grid[0].map((_, hour) => grid.reduce((sum, row) => sum + row[hour], 0));
  const dayTotals = grid.map(row => row.reduce((sum, level) => sum + level, 0));
  const maxHour = Math.max(...hourTotals);
  const maxDay = Math.max(...dayTotals);
  return <figure className="m-0">
    <figcaption className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">By time of day</figcaption>
    <div className="overflow-x-auto">
      <div role="img" aria-label="Heatmap of fictional activity by weekday and hour; weekday working hours are busiest." className="grid min-w-[560px] grid-cols-[36px_repeat(24,minmax(0,1fr))_48px] gap-[2px]">
        <span />
        {hourTotals.map((total, hour) => <span key={hour} className="flex h-6 items-end"><span className="w-full bg-fg" style={{ height: `${(total / maxHour) * 100}%` }} /></span>)}
        <span />
        {grid.map((row, day) => [
          <span key={`${day}-label`} className="self-center pr-2 text-right text-[11px] text-muted">{WEEKDAYS[day]}</span>,
          ...row.map((level, hour) => <span key={`${day}-${hour}`} className={`aspect-square border border-border ${HEAT_CELL_CLASSES[level]}`} />),
          <span key={`${day}-total`} className="flex items-center pl-2"><span className="h-1.5 bg-fg" style={{ width: `${(dayTotals[day] / maxDay) * 100}%` }} /></span>,
        ])}
      </div>
    </div>
  </figure>;
}

function UsagePanel({ range, onRange }: { range: UsageRange; onRange: (range: UsageRange) => void }) {
  const summary = usageSummary(range);
  return <>
    <PanelHeader>
      <h3 className="m-0 flex items-center gap-2 text-[15px] font-semibold text-fg"><ActivityIcon />Activity</h3>
      <RangeTabs range={range} onRange={onRange} />
    </PanelHeader>
    <div className="flex flex-col gap-8 px-5 py-6" aria-live="polite">
      <p className="m-0 text-[13px] text-muted">Fictional prompt history for this period. Counts describe sample records only.</p>
      <div className="flex"><Stat value={summary.activeDays} label="Active days" /><Stat value={summary.sessions} label="Sessions" /><Stat value={summary.prompts} label="Prompts" /></div>
      <PromptBars range={range} />
      <Heatmap />
    </div>
  </>;
}

function DemoSurface({ view, filters, range, onView, onFilters, onRange }: SurfaceProps) {
  // The app's Ctrl+K search shortcut is left out: on this site Ctrl+K already opens the AI guide.
  return <div className="grid overflow-hidden rounded-2xl border border-border-strong bg-bg-2 text-fg shadow-soft md:min-h-[560px] md:grid-cols-[60px_220px_minmax(0,1fr)]">
    <Rail view={view} onView={onView} />
    <Sidebar view={view} filters={filters} onFilters={onFilters} />
    <div className="m-0 min-w-0 overflow-hidden bg-surface md:my-2 md:mr-2 md:rounded-xl md:border md:border-border">
      {view === 'skills' && <SkillsPanel filters={filters} onFilters={onFilters} />}
      {view === 'plugins' && <PluginsPanel filters={filters} onFilters={onFilters} />}
      {view === 'mcp' && <McpPanel filters={filters} onFilters={onFilters} />}
      {view === 'usage' && <UsagePanel range={range} onRange={onRange} />}
    </div>
  </div>;
}

export function MegatronDemo() {
  const view = useDemoView();
  const [storedFilters, setStoredFilters] = useState<Filters>(() => filtersFor(DEFAULT_DEMO_VIEW));
  const [range, setRange] = useState<UsageRange>(DEFAULT_RANGE);
  // Filters belong to one view: when the view changes (by click, link or guide), they start fresh.
  const filters = storedFilters.view === view ? storedFilters : filtersFor(view);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const changeView = (next: DemoView) => { setDemoView(next); setStoredFilters(filtersFor(next)); };
  const changeFilters = (patch: Partial<Filters>) => setStoredFilters({ ...filters, ...patch });
  const reset = () => { changeView(DEFAULT_DEMO_VIEW); setRange(DEFAULT_RANGE); };
  const surface = <DemoSurface view={view} filters={filters} range={range} onView={changeView} onFilters={changeFilters} onRange={setRange} />;
  return <section id="demo" className="demo-section section rule">
    {demoFragmentNames.map(name => <span className="demo-anchor" id={`demo-${name}`} key={name} aria-hidden="true" />)}
    <Eyebrow>Explore / Megatron</Eyebrow>
    <div className="section-heading"><h2>Get a feel for it.</h2><p>Megatron’s main screens, rebuilt in the browser with fictional data. No local files, plugin changes, or real usage.</p></div>
    <div className="demo-toolbar"><span><span className="small-dot" /> Interactive sample</span><div><button onClick={reset}>Reset</button><button onClick={() => dialog.current?.showModal()}>Expand ↗</button></div></div>
    {surface}
    <p className="demo-footnote">A browser replica with made-up data, not the running desktop application. <a href="https://getmegatron.app/">Explore the product website ↗</a></p>
    <dialog ref={dialog} className="demo-dialog" aria-labelledby={titleId}>
      <div className="dialog-heading"><h2 id={titleId}>Megatron sample explorer</h2><button onClick={() => dialog.current?.close()}>Close ×</button></div>
      {surface}
      <div className="demo-toolbar"><span>Sample data only</span><button onClick={reset}>Reset sample</button></div>
    </dialog>
  </section>;
}
