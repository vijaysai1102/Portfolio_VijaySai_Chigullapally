import { profile } from '@/content/portfolio';
import { ScannedPortrait } from './scanned-portrait';

const ORBIT_LABELS = [
  { number: '01', text: 'Models', position: 'left-[2%] top-[17%]' },
  { number: '02', text: 'Systems', position: 'right-[-2%] top-[46%]' },
  { number: '03', text: 'Interfaces', position: 'left-[4%] bottom-[13%]' },
] as const;

/** The portrait box is 114% of the arch height (≤ 361px tall, about 380px wide), so it never needs more than ~380 CSS pixels. */
const PORTRAIT_SIZES = '(min-width: 1024px) 380px, 80vw';

const labelClass = 'absolute z-10 inline-flex items-center gap-2 rounded-lg border border-border bg-surface/85 px-2.5 py-1.5 text-[12.5px] text-fg shadow-soft backdrop-blur';

/** The original studio's orbital diagram around a break-out arch: the cut-out portrait rises past the arch's curved top. */
export function OrbitPortrait() {
  const { portrait } = profile;
  return <figure className="relative m-0 aspect-square w-full max-w-[480px] justify-self-center lg:justify-self-end">
    <svg viewBox="0 0 480 480" aria-hidden="true" className="absolute inset-0 size-full text-border-strong">
      <defs><pattern id="orbit-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="var(--dot)" /></pattern></defs>
      <circle cx="240" cy="240" r="228" fill="url(#orbit-dots)" />
      <circle cx="240" cy="240" r="200" fill="none" stroke="currentColor" />
      <circle cx="240" cy="240" r="156" fill="none" stroke="currentColor" strokeDasharray="3 7" />
      <path d="M40 240h400M240 40v400" stroke="currentColor" strokeOpacity=".6" />
      <g className="origin-center animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
        <circle cx="240" cy="40" r="5" fill="var(--accent-text)" />
        <circle cx="413" cy="340" r="5" fill="var(--accent-text)" />
        <circle cx="67" cy="340" r="5" fill="var(--accent-text)" />
      </g>
    </svg>
    <div className="absolute left-[23%] top-[17%] h-[66%] w-[54%]">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-full rounded-b-[28px] border border-border bg-surface-2 shadow-soft">
        <div className="absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-[length:14px_14px] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,var(--portrait-glow),transparent_62%)]" />
      </div>
      {/* Clipped at the sides and bottom only, so the head can rise above the arch. */}
      <div className="absolute inset-0 z-[1] [clip-path:inset(-40%_0_0_0_round_0_0_28px_28px)]">
        {portrait && <ScannedPortrait src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} sizes={PORTRAIT_SIZES} />}
      </div>
    </div>
    {ORBIT_LABELS.map(label => <span key={label.number} className={`${labelClass} ${label.position}`} aria-hidden="true"><span className="font-mono text-[11px] text-accent-text">{label.number}</span>{label.text}</span>)}
    <figcaption className="absolute bottom-[1%] right-[4%] z-10 rounded-xl border border-border bg-surface/90 px-3 py-2 text-right shadow-soft backdrop-blur">
      <span className="block text-[13px] font-semibold text-fg">{profile.name}</span>
      <span className="block text-[12px] text-muted">MS CSE · University of North Texas</span>
    </figcaption>
  </figure>;
}
