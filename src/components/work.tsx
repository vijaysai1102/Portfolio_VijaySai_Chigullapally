import type { Project } from '@/content/model';
import { additionalWork, projects } from '@/content/portfolio';
import { ProjectArt } from './project-art';
import { SectionHeading } from './section-heading';
import { SpotlightCard } from './spotlight-card';
import { WorkLens } from './work-lens';
import { PROJECT_ROLES, type ProjectRole } from '@/content/model';
import { projectsForLens } from '@/lib/role-lens';

const projectHref = (project: Project) => project.sections.length ? `/projects/${project.id}` : project.website ?? project.source;
const byId = (id: string) => [...projects, ...additionalWork].find(project => project.id === id);

/* Bento placement is editorial: the flagship and strongest ML result lead, case studies with artwork follow. */
const LAYOUT: { id: string; span: string; art?: boolean }[] = [
  { id: 'megatron', span: 'lg:col-span-4 lg:row-span-2', art: true },
  { id: 'pneumonet', span: 'lg:col-span-2 lg:row-span-2' },
  { id: 'living-campus', span: 'lg:col-span-3', art: true },
  { id: 'f1-rag', span: 'lg:col-span-3', art: true },
  { id: 'weatherscope', span: 'lg:col-span-2' },
  { id: 'silver-predictor', span: 'lg:col-span-2' },
  { id: 'newgrad-job-scanner', span: 'lg:col-span-2' },
];

function Arrow() {
  return <span aria-hidden="true" className="absolute right-5 top-5 grid size-8 place-items-center rounded-lg border border-border text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">↗</span>;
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

function ProjectCard({ project, span, art }: { project: Project; span: string; art?: boolean }) {
  const caseStudy = project.sections.length > 0;
  return <SpotlightCard id={`project-${project.id}`} href={projectHref(project)} roles={project.roles} className={`min-h-[230px] ${span}`}>
    <span className="relative font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint">{project.id === 'megatron' ? 'Featured · ' : ''}{project.category}</span>
    <Arrow />
    <h3 className="relative m-0 mt-2 text-[22px] font-semibold tracking-[-0.02em] text-fg">{project.title}</h3>
    <p className="relative m-0 mt-2 max-w-[560px] text-[14.5px] leading-relaxed text-muted">{project.summary}</p>
    <div className="relative mt-3 flex flex-wrap gap-1.5">{project.stack.map(item => <span key={item} className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-faint">{item}</span>)}</div>
    {art && <div className={`bento-art bento-art-${project.id} relative mt-5 flex-1 overflow-hidden rounded-xl`}><ProjectArt id={project.id} /></div>}
    {project.id === 'pneumonet' && <PneumoComparison />}
    {project.metric && project.id !== 'pneumonet' && !art && <p className="relative m-0 mt-auto flex items-baseline gap-2 pt-5"><b className="text-[28px] font-semibold tracking-[-0.03em] text-fg">{project.metric.value}</b><span className="text-[12.5px] text-muted">{project.metric.label}</span></p>}
    <span className="relative mt-4 text-[13px] font-medium text-accent-text">{caseStudy ? 'Read the case study' : project.website ? 'Open the live project' : 'View the source'} →</span>
  </SpotlightCard>;
}

export function Work() {
  const pingback = byId('pingback');
  const shown = [...LAYOUT.map(item => byId(item.id)), pingback].filter((project): project is Project => Boolean(project));
  const counts = Object.fromEntries(PROJECT_ROLES.map(role => [role, projectsForLens(shown, role).length])) as Record<ProjectRole, number>;
  return <section id="work" className="scroll-mt-24 pt-24">
    <SectionHeading eyebrow="01 / Selected work" title={<>Things I’ve built,<br />and what they measured.</>} aside="Each card opens a case study, a live demo or the source, with the numbers and the limits." />
    <WorkLens counts={counts} total={shown.length}>
    <div className="grid grid-cols-1 gap-3.5 lg:auto-rows-[minmax(230px,auto)] lg:grid-cols-6">
      {LAYOUT.map(item => { const project = byId(item.id); return project ? <ProjectCard key={project.id} project={project} span={item.span} art={item.art} /> : null; })}
    </div>
    {pingback && <a id={`project-${pingback.id}`} href={pingback.source} data-roles={pingback.roles?.join(' ')} className="group mt-3.5 flex flex-col items-start gap-x-4 gap-y-1 rounded-2xl sm:flex-row sm:items-center border border-border bg-surface px-6 py-4 no-underline transition hover:border-border-strong">
      <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint">Also on the workbench</span>
      <span className="font-semibold text-fg">{pingback.title}</span>
      <span className="min-w-0 text-[14px] text-muted sm:flex-1">{pingback.summary}</span>
      <span aria-hidden="true" className="text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text">↗</span>
    </a>}
    </WorkLens>
  </section>;
}
