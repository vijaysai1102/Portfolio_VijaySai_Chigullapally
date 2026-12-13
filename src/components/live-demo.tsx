'use client';
import { useState } from 'react';
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from './button-styles';

/* The deployed apps need scripts, their own origin and forms; popups let "open in a new tab" links inside them work. */
const FRAME_SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-popups allow-downloads';

type Props = { title: string; embedUrl: string; pageUrl: string; note: string };

/** Loads a deployed project only on request: each app is third-party hosted, can be heavy, and may need to wake from sleep. */
export function LiveDemo({ title, embedUrl, pageUrl, note }: Props) {
  const [loaded, setLoaded] = useState(false);
  return <div>
    <div className="overflow-hidden rounded-2xl border border-border bg-bg-2">
      {loaded
        ? <iframe src={embedUrl} title={`${title} live demo`} loading="lazy" sandbox={FRAME_SANDBOX} referrerPolicy="no-referrer"
            className="block h-[640px] w-full border-0 bg-white sm:h-[760px]" />
        : <div className="grid min-h-[340px] place-items-center p-8 text-center">
          <div className="max-w-[440px]">
            <p className="m-0 text-[17px] font-semibold text-fg">The real {title}, in this page</p>
            <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-muted">It loads from its own hosting only when you ask.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => setLoaded(true)} className={BUTTON_PRIMARY}>Load the live demo</button>
              <a href={pageUrl} className={BUTTON_SECONDARY}>Open in a new tab ↗</a>
            </div>
          </div>
        </div>}
    </div>
    <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-faint">{note}</p>
  </div>;
}
