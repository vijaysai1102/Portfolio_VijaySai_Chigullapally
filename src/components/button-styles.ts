/** Shared call-to-action styles, so hero, contact and case pages keep one button hierarchy. */
const BUTTON_BASE = 'inline-flex h-11 items-center gap-2 rounded-xl border px-[18px] text-[14px] font-medium no-underline transition hover:-translate-y-px';

export const BUTTON_PRIMARY = `${BUTTON_BASE} border-fg bg-fg text-bg`;
export const BUTTON_SECONDARY = `${BUTTON_BASE} border-border-strong text-fg hover:border-fg`;
export const BUTTON_ACCENT = `${BUTTON_BASE} border-accent-text/40 bg-accent-soft text-accent-text`;
