import { profile } from '@/content/portfolio';
import { emailHref, resumeHref } from '@/lib/contact';
import { AskPanel } from './ask-panel';
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from './button-styles';
import { OrbitPortrait } from './orbit-portrait';

/** Direct actions come before the guide, so a visitor who does not want to chat still has a next step. */
function HeroActions() {
  return <div className="mt-8 flex flex-wrap gap-2.5">
    <a className={BUTTON_PRIMARY} href="#work">See my work <span aria-hidden="true">↓</span></a>
    {profile.resume && <a className={BUTTON_SECONDARY} href={resumeHref(profile.resume)}>Résumé</a>}
    {profile.email && <a className={BUTTON_SECONDARY} href={emailHref(profile.email)}>Email me</a>}
    <a className={BUTTON_SECONDARY} href={profile.linkedin}>LinkedIn ↗</a>
  </div>;
}

export function Hero() {
  return <section id="home" className="relative overflow-hidden pb-16 pt-32 lg:pt-36">
    <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_40%_35%,#000_25%,transparent_75%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-soft blur-3xl" />
    <div className="relative mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
      <div>
        <p className="m-0 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-2 pr-3 text-[13px] leading-none text-muted">
          <span className="size-2 rounded-full bg-[#22c55e] shadow-[0_0_0_0_rgb(34_197_94/.6)] motion-safe:animate-[live-pulse_2.2s_infinite]" aria-hidden="true" />{profile.availability}
        </p>
        <h1 className="mb-4 mt-6 text-[clamp(42px,6vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg">
          {profile.shortName}<br />builds <em className="font-serif text-[1.04em] font-normal text-accent-text">AI products</em><br />end to end.
        </h1>
        <p className="m-0 max-w-[560px] text-lg leading-relaxed text-muted">
          {profile.role}. Models, the systems around them, and the interfaces people use: production AI features at NovaChat AI, ML research at UNT, and open-source tools like Megatron.
        </p>
        <HeroActions />
        <AskPanel />
      </div>
      <OrbitPortrait />
    </div>
  </section>;
}
