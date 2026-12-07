export function SectionHeading({ eyebrow, title, aside }: { eyebrow: string; title: React.ReactNode; aside?: string }) {
  return <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <div>
      <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">{eyebrow}</p>
      <h2 className="m-0 mt-4 text-[clamp(30px,3.8vw,46px)] font-semibold leading-[1.05] tracking-[-0.035em] text-fg">{title}</h2>
    </div>
    {aside && <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">{aside}</p>}
  </div>;
}
