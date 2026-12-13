import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Project, ProjectDemo } from '@/content/model';
import { additionalWork, getProject, projectHref, projects } from '@/content/portfolio';
import { hasProjectArt, ProjectArt } from '@/components/project-art';
import { LiveDemo } from '@/components/live-demo';
import { PneumoNetResults } from '@/components/pneumonet-results';
import { MegatronDemo } from '@/components/megatron-demo';
import { AskGuideButton } from '@/components/ask-guide-button';
import { BUTTON_ACCENT, BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/components/button-styles';
import { SpotlightCard } from '@/components/spotlight-card';
import { pageMetadata } from '@/lib/server/site';

type Props = { params: Promise<{ slug: string }> };
const WEATHERSCOPE_REPORT = 'https://github.com/vijaysai1102/WeatherScope-AI/blob/master/outputs/reports/REPORT.md';
const F1_REVIEWED_SOURCES = [
  { label: '2026 FIA Section C (PDF)', href: 'https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_c_technical_-_iss_21_-_2026-10-19.pdf' },
  { label: '2027 FIA Section C (PDF)', href: 'https://www.fia.com/system/files/documents/fia_2027_f1_regulations_-_section_c_technical_-_iss_04_-_2026-10-19.pdf' },
  { label: 'FIA regulations index', href: 'https://www.fia.com/regulation/category/110' },
  { label: 'Reviewed revision', href: 'https://github.com/vijaysai1102/F1_Spec_RAG_Agent/tree/be46dd4fc33a374ad03d8185a8b2af651bb7708c' },
];
const RELATED_COUNT = 3;
/** Matches the id of MegatronDemo's section, so every case study's demo answers to the same link. */
const DEMO_ANCHOR = 'demo';
const sectionNumber = (index: number) => String(index + 1).padStart(2, '0');

export const dynamicParams = false;
export function generateStaticParams() { return projects.filter(project => project.sections.length).map(project => ({ slug: project.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata(project.title, project.summary, `/projects/${project.id}`) : {};
}

function CaseHeader({ project }: { project: Project }) {
  return <header className="grid grid-cols-1 items-end gap-10 pb-12 pt-6 lg:grid-cols-[minmax(0,1fr)_320px]">
    <div>
      <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">{project.category} / Case study</p>
      <h1 className="m-0 mt-5 text-[clamp(44px,7vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg">{project.title}</h1>
      <p className="m-0 mt-5 max-w-[640px] text-[19px] leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-2.5">
        {project.demo && <a className={BUTTON_PRIMARY} href={`#${DEMO_ANCHOR}`}>Try it live <span aria-hidden="true">↓</span></a>}
        <a className={project.demo ? BUTTON_SECONDARY : BUTTON_PRIMARY} href={project.source}>View the source ↗</a>
        {project.website && <a className={BUTTON_SECONDARY} href={project.website}>{project.id === 'megatron' ? 'Product website' : 'Open the full app'} ↗</a>}
        <AskGuideButton className={BUTTON_ACCENT} question={`Explain ${project.title} in two sentences.`}>✦ Ask the guide</AskGuideButton>
      </div>
    </div>
    <aside className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
      {project.metric && <>
        <p className="m-0 text-[40px] font-semibold leading-none tracking-[-0.035em] text-fg">{project.metric.value}</p>
        <p className="m-0 mt-2 text-[14px] leading-snug text-muted">{project.metric.label}</p>
      </>}
      <p className={`m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-faint ${project.metric ? 'mt-6 border-t border-border pt-5' : ''}`}>Built with</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">{project.stack.map(item => <span key={item} className="rounded-md border border-border bg-bg-2 px-2 py-1 font-mono text-[11.5px] text-muted">{item}</span>)}</div>
    </aside>
  </header>;
}

function CaseBody({ project }: { project: Project }) {
  return <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
    <nav aria-label="Case study contents" className="lg:sticky lg:top-28 lg:self-start">
      <p className="m-0 mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">In this case study</p>
      <ol className="m-0 grid list-none gap-1 p-0">
        {project.sections.map((section, index) => <li key={section.heading}>
          <a href={`#section-${index}`} className="flex gap-3 rounded-lg px-2 py-1.5 text-[13.5px] text-muted no-underline transition hover:bg-surface-2 hover:text-fg">
            <span className="font-mono text-[11.5px] text-accent-text">{sectionNumber(index)}</span>{section.heading}</a>
        </li>)}
        {project.demo && <li>
          <a href={`#${DEMO_ANCHOR}`} className="flex gap-3 rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-fg no-underline transition hover:bg-surface-2">
            <span className="font-mono text-[11.5px] text-accent-text">{sectionNumber(project.sections.length)}</span>Try it live</a>
        </li>}
      </ol>
    </nav>
    <article className="max-w-[720px]">
      {project.sections.map((section, index) => <section key={section.heading} id={`section-${index}`} className="scroll-mt-28 border-t border-border py-9 first:border-t-0 first:pt-0">
        <span className="font-mono text-[12px] text-accent-text">{sectionNumber(index)}</span>
        <h2 className="m-0 mt-2 text-[clamp(26px,3vw,34px)] font-semibold leading-tight tracking-[-0.03em] text-fg">{section.heading}</h2>
        <p className="m-0 mt-4 text-[17px] leading-[1.75] text-muted">{section.body}</p>
      </section>)}
      <aside className="mt-6 rounded-2xl border border-border bg-surface-2 p-6">
        <h2 className="m-0 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-muted">Sources</h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-muted">The figures here come from the project’s own repository, reports and release history. Everything is public, so you can check it.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
          <a className="text-accent-text no-underline hover:underline" href={project.source}>Repository ↗</a>
          {project.id === 'weatherscope' && <a className="text-accent-text no-underline hover:underline" href={WEATHERSCOPE_REPORT}>Saved evaluation report ↗</a>}
          {project.id === 'f1-rag' && F1_REVIEWED_SOURCES.map(({ label, href }) => <a key={href} className="text-accent-text no-underline hover:underline" href={href}>{label} ↗</a>)}
          {project.website && <a className="text-accent-text no-underline hover:underline" href={project.website}>{project.id === 'megatron' ? 'getmegatron.app' : 'Live app'} ↗</a>}
        </div>
      </aside>
    </article>
  </div>;
}

/** The illustration when a project has one; PneumoNet shows its measured results instead of a drawing. */
function CaseVisual({ project }: { project: Project }) {
  if (hasProjectArt(project.id)) return <div className={`case-art case-art-${project.id} overflow-hidden rounded-3xl`}><ProjectArt id={project.id} /></div>;
  if (project.id === 'pneumonet') return <div className="rounded-3xl border border-border bg-surface p-6 shadow-soft md:px-[12%] md:py-12"><PneumoNetResults className="text-[14px]" /></div>;
  return null;
}

/** Every live project runs here, at the same #demo anchor: an embedded deployment, or Megatron's built-in sample. */
function CaseDemo({ project, demo }: { project: Project; demo: ProjectDemo }) {
  if (demo.kind === 'sample') return <MegatronDemo />;
  return <section id={DEMO_ANCHOR} className="scroll-mt-28 border-t border-border py-16">
    <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">Try it live / {project.title}</p>
    <h2 className="m-0 mb-6 mt-4 text-[clamp(28px,3.4vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-fg">{demo.prompt}.</h2>
    <LiveDemo title={project.title} embedUrl={demo.embedUrl} pageUrl={project.website ?? demo.embedUrl} note={demo.note} />
  </section>;
}

function RelatedWork({ current }: { current: Project }) {
  const related = [...projects, ...additionalWork].filter(item => item.id !== current.id && item.id !== 'pingback').slice(0, RELATED_COUNT);
  return <section className="border-t border-border py-16">
    <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">Keep exploring</p>
    <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
      {related.map(item => <SpotlightCard key={item.id} href={projectHref(item)} label={item.title} className="min-h-[200px]">
        <span className="relative font-mono text-[11px] uppercase tracking-[0.08em] text-faint">{item.category}</span>
        <h3 className="relative m-0 mt-2 text-[20px] font-semibold tracking-[-0.02em] text-fg">{item.title} <span aria-hidden="true" className="text-muted transition group-hover:text-accent-text">↗</span></h3>
        <p className="relative m-0 mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">{item.summary}</p>
        {item.metric && <p className="relative m-0 mt-auto flex items-baseline gap-2 pt-4"><b className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{item.metric.value}</b><span className="text-[12px] text-muted">{item.metric.label}</span></p>}
      </SpotlightCard>)}
    </div>
    <Link href="/#contact" className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-fg no-underline hover:underline">Get in touch <span aria-hidden="true">↗</span></Link>
  </section>;
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project || !project.sections.length) notFound();
  return <main id="main" tabIndex={-1} className="container pt-28 outline-none">
    <Link href="/#work" className="inline-flex items-center gap-2 text-[13px] text-muted no-underline hover:text-fg"><span aria-hidden="true">←</span> All work</Link>
    <CaseHeader project={project} />
    <CaseVisual project={project} />
    <CaseBody project={project} />
    {project.demo && <CaseDemo project={project} demo={project.demo} />}
    <RelatedWork current={project} />
  </main>;
}
