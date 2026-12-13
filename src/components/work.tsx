import type { Project } from '@/content/model';
import { additionalWork, projectHref, projects } from '@/content/portfolio';
import { PneumoNetEmbed } from './pneumonet-embed';
import { ProjectArt } from './project-art';
import { SectionHeading } from './section-heading';
import { SpotlightCard } from './spotlight-card';
import { WorkLens } from './work-lens';
import { PROJECT_ROLES, type ProjectRole } from '@/content/model';
import { projectsForLens } from '@/lib/role-lens';

const byId = (id: string) => [...projects, ...additionalWork].find(project => project.id === id);

/** What fills the lower half of a card: project artwork, PneumoNet's result bars, or (by default) the headline metric. */
type CardVisual = 'art' | 'pneumonet-results' | 'metric';
type CardLayout = { id: string; span: string; visual?: CardVisual; featured?: boolean };

/* Bento placement is editorial: the flagship and strongest ML result lead, case studies with artwork follow. */
const LAYOUT: readonly CardLayout[] = [
  { id: 'megatron', span: 'lg:col-span-4 lg:row-span-2', visual: 'art', featured: true },
  { id: 'pneumonet', span: 'lg:col-span-2 lg:row-span-2', visual: 'pneumonet-results' },
  { id: 'living-campus', span: 'lg:col-span-3', visual: 'art' },
  { id: 'f1-rag', span: 'lg:col-span-3', visual: 'art' },
  { id: 'weatherscope', span: 'lg:col-span-2' },
  { id: 'silver-predictor', span: 'lg:col-span-2' },
  { id: 'newgrad-job-scanner', span: 'lg:col-span-2' },
];

function primaryAction(project: Project) {
  if (project.sections.length) return 'Read the case study';
  return project.website ? 'Open the live project' : 'View the source';
}

function Arrow() {
  return <span aria-hidden="true" className="absolute right-5 top-5 grid size-8 place-items-center rounded-lg border border-border text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">↗</span>;
}

function LiveBadge() {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 px-2 py-0.5 text-[10.5px] normal-case tracking-normal text-muted">
    <span aria-hidden="true" className="size-1.5 rounded-full bg-[#22c55e]" />Live
  </span>;
}

function PneumoComparison() {
  const rows = [{ label: 'CNN baseline', width: '74.5%', value: '74–75%', win: false }, { label: 'ResNet50', width: '92.5%', value: '92–93%', win: true }, { label: 'Recall', width: '98.2%', value: '98.2%', win: true }];
  return <div className="relative mt-auto grid gap-2.5 rounded-xl border border-border bg-bg-2 p-4" aria-label="Test accuracy: CNN baseline 74 to 75 percent, ResNet50 92 to 93 percent, recall 98.2 percent">
    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">Test results</span>
    {rows.map(row => <div key={row.label} aria-hidden="true" className="grid grid-cols-[88px_1fr_52px] items-center gap-2.5 text-[12.5px] text-muted">
      <span>{row.label}</span><span className="h-2 rounded-full bg-border"><span className={`block h-full rounded-full ${row.win ? 'bg-accent-text' : 'bg-faint'}`} style={{ width: row.width }} /></span><b className="text-right font-mono font-medium text-fg">{row.value}</b>
    </div>)}
  </div>;
}

function CardVisualBlock({ project, visual }: { project: Project; visual: CardVisual }) {
  if (visual === 'art') return <div className={`bento-art bento-art-${project.id} relative mt-5 flex-1 overflow-hidden rounded-xl`}><ProjectArt id={project.id} /></div>;
  if (visual === 'pneumonet-results') return <PneumoComparison />;
  if (!project.metric) return null;
  return <p className="relative m-0 mt-auto flex items-baseline gap-2 pt-5"><b className="text-[28px] font-semibold tracking-[-0.03em] text-fg">{project.metric.value}</b><span className="text-[12.5px] text-muted">{project.metric.label}</span></p>;
}

function ProjectCard({ project, layout }: { project: Project; layout: CardLayout }) {
  const action = primaryAction(project);
  // A case study is the card's main link, so its live app gets a separate link; otherwise the card already opens it.
  const separateLiveLink = project.sections.length > 0 && project.website;
  return <SpotlightCard id={`project-${project.id}`} href={projectHref(project)} label={`${project.title}: ${action.toLowerCase()}`} roles={project.roles} className={`min-h-[230px] ${layout.span}`}>
    <span className="relative flex flex-wrap items-center gap-2 pr-10 font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint">{layout.featured ? 'Featured · ' : ''}{project.category}{project.website && <LiveBadge />}</span>
    <Arrow />
    <h3 className="relative m-0 mt-2 text-[22px] font-semibold tracking-[-0.02em] text-fg">{project.title}</h3>
    <p className="relative m-0 mt-2 max-w-[560px] text-[14.5px] leading-relaxed text-muted">{project.summary}</p>
    <div className="relative mt-3 flex flex-wrap gap-1.5">{project.stack.map(item => <span key={item} className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-faint">{item}</span>)}</div>
    <CardVisualBlock project={project} visual={layout.visual ?? 'metric'} />
    <div className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium">
      <span aria-hidden="true" className="text-accent-text">{action} →</span>
      {separateLiveLink && <a href={project.website} className="relative z-[2] text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent-text">Live demo ↗<span className="sr-only"> for {project.title}</span></a>}
    </div>
  </SpotlightCard>;
}

/** PneumoNet runs in the page; the other live apps are linked from their cards above. */
function PneumoNetTryIt() {
  const pneumonet = byId('pneumonet');
  return <div id="demos" className="mt-3.5 scroll-mt-28 rounded-2xl border border-border bg-surface p-5 shadow-soft">
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="m-0 text-[19px] font-semibold tracking-[-0.015em] text-fg">Try PneumoNet in your browser <span className="font-mono text-[11.5px] font-normal uppercase tracking-[0.08em] text-faint">· ResNet50 · Grad-CAM</span></h3>
      {pneumonet?.metric && <p className="m-0 text-[13px] text-muted"><b className="text-fg">{pneumonet.metric.value}</b> {pneumonet.metric.label}</p>}
    </div>
    <PneumoNetEmbed />
    <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-faint">An educational model, not a medical device. Don’t use it for diagnosis.</p>
  </div>;
}

export function Work() {
  const pingback = byId('pingback');
  const shown = [...LAYOUT.map(item => byId(item.id)), pingback].filter((project): project is Project => Boolean(project));
  const counts = Object.fromEntries(PROJECT_ROLES.map(role => [role, projectsForLens(shown, role).length])) as Record<ProjectRole, number>;
  return <section id="work" className="scroll-mt-24 pt-28">
    <SectionHeading eyebrow="02 / Selected work" title={<>Things I’ve built,<br />and what they measured.</>} aside="Each card opens a case study, a live app or the source, with the numbers and the limits." />
    <WorkLens counts={counts} total={shown.length}>
    <div className="grid grid-cols-1 gap-3.5 lg:auto-rows-[minmax(230px,auto)] lg:grid-cols-6">
      {LAYOUT.map(layout => { const project = byId(layout.id); return project ? <ProjectCard key={project.id} project={project} layout={layout} /> : null; })}
    </div>
    {pingback && <a id={`project-${pingback.id}`} href={pingback.source} data-roles={pingback.roles?.join(' ')} className="group mt-3.5 flex flex-col items-start gap-x-4 gap-y-1 rounded-2xl sm:flex-row sm:items-center border border-border bg-surface px-6 py-4 no-underline transition hover:border-border-strong">
      <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint">Also on the workbench</span>
      <span className="font-semibold text-fg">{pingback.title}</span>
      <span className="min-w-0 text-[14px] text-muted sm:flex-1">{pingback.summary}</span>
      <span aria-hidden="true" className="text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text">↗</span>
    </a>}
    </WorkLens>
    <PneumoNetTryIt />
  </section>;
}
