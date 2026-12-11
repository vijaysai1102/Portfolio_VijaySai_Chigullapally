import { additionalWork, projects } from '@/content/portfolio';
import { PneumoNetEmbed } from './pneumonet-embed';
import { SectionHeading } from './section-heading';

/* Hosting notes are shown so a slow cold start reads as expected behavior rather than a broken link. */
const LIVE_LINKS = [
  { id: 'megatron', label: 'Interactive product demo', note: 'The real Megatron interface with sample data, in your browser.' },
  { id: 'living-campus', label: 'Talk to the characters', note: 'Streamlit app; may need a moment to wake.' },
  { id: 'silver-predictor', label: 'Latest forecast dashboard', note: 'Rebuilt every weekday by GitHub Actions.' },
  { id: 'f1-rag', label: 'Ask about F1 regulations', note: 'Compare the 2026 and 2027 technical rules with citations to the official FIA PDFs. Streamlit may take a moment to wake.' },
] as const;

export function LiveDemos() {
  const all = [...projects, ...additionalWork];
  const pneumonet = all.find(project => project.id === 'pneumonet');
  return <section id="demos" className="scroll-mt-24 pt-28">
    <SectionHeading eyebrow="02 / Try it live" title={<>Don’t take my word for it. <em className="font-serif font-normal text-accent-text">Run it.</em></>} aside="Real deployments, not screenshots. Each one runs on its own hosting." />
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="m-0 text-[19px] font-semibold tracking-[-0.015em] text-fg">PneumoNet <span className="font-mono text-[11.5px] font-normal uppercase tracking-[0.08em] text-faint">· ResNet50 · Grad-CAM</span></h3>
          {pneumonet?.metric && <p className="m-0 text-[13px] text-muted"><b className="text-fg">{pneumonet.metric.value}</b> {pneumonet.metric.label}</p>}
        </div>
        <PneumoNetEmbed />
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-faint">An educational model, not a medical device. Don’t use it for diagnosis.</p>
      </div>
      <ul className="m-0 grid list-none content-start gap-3 p-0">
        {LIVE_LINKS.map(link => {
          const project = all.find(item => item.id === link.id);
          if (!project?.website) return null;
          return <li key={link.id}>
            <a href={project.website} className="group flex flex-col rounded-2xl border border-border bg-surface p-5 no-underline shadow-soft transition hover:border-border-strong">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">{project.title}</span>
              <span className="mt-1.5 flex items-center justify-between gap-3 text-[17px] font-semibold tracking-[-0.01em] text-fg">{link.label}<span aria-hidden="true" className="text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text">↗</span></span>
              <span className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{link.note}</span>
            </a>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
