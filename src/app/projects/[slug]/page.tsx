import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Project } from '@/content/model';
import { additionalWork, getProject, projects } from '@/content/portfolio';
import { ProjectArt } from '@/components/project-art';
import { MegatronDemo } from '@/components/megatron-demo';
import { AskGuideButton } from '@/components/ask-guide-button';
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
const sectionNumber = (index: number) => String(index + 1).padStart(2, '0');
const projectHref = (project: Project) => project.sections.length ? `/projects/${project.id}` : project.website ?? project.source;

export const dynamicParams = false;
export function generateStaticParams() { return projects.filter(project => project.sections.length).map(project => ({ slug: project.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata(project.title, project.summary, `/projects/${project.id}`) : {};
}

const button = 'inline-flex h-11 items-center gap-2 rounded-xl border px-[18px] text-[14px] font-medium no-underline transition hover:-translate-y-px';

function CaseHeader({ project }: { project: Project }) {
  return <header className="grid grid-cols-1 items-end gap-10 pb-12 pt-6 lg:grid-cols-[minmax(0,1fr)_320px]">
    <div>
      <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">{project.category} / Case study</p>
      <h1 className="m-0 mt-5 text-[clamp(44px,7vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg">{project.title}</h1>
      <p className="m-0 mt-5 max-w-[640px] text-[19px] leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <a className={`${button} border-fg bg-fg text-bg`} href={project.source}>View the source ↗</a>
        {project.website && <a className={`${button} border-border-strong text-fg`} href={project.website}>{project.id === 'megatron' ? 'Product website' : 'Open the app'} ↗</a>}
        <AskGuideButton className={`${button} border-accent-text/40 bg-accent-soft text-accent-text`} question={`Explain ${project.title} in two sentences.`}>✦ Ask the guide</AskGuideButton>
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
    <div className={`case-art case-art-${project.id} overflow-hidden rounded-3xl`}><ProjectArt id={project.id} /></div>
    <CaseBody project={project} />
    {project.id === 'megatron' && <MegatronDemo />}
    <RelatedWork current={project} />
  </main>;
}
