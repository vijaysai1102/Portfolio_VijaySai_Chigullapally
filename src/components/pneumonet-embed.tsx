'use client';
import { useState } from 'react';

const SPACE_EMBED_URL = 'https://vijaysai16-pneumonet.hf.space/';
const SPACE_PAGE_URL = 'https://huggingface.co/spaces/Vijaysai16/pneumonet';

/** Loads the Hugging Face Space only on request: it is heavy, third-party, and may need to wake from sleep. */
export function PneumoNetEmbed() {
  const [loaded, setLoaded] = useState(false);
  return <div className="overflow-hidden rounded-2xl border border-border bg-bg-2">
    {loaded
      ? <iframe src={SPACE_EMBED_URL} title="PneumoNet live demo on Hugging Face Spaces" loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" referrerPolicy="no-referrer"
          className="block h-[640px] w-full border-0 bg-white sm:h-[720px]" />
      : <div className="grid min-h-[320px] place-items-center p-8 text-center">
        <div className="max-w-[420px]">
          <p className="m-0 text-[15px] font-semibold text-fg">Run the real model on a chest X-ray</p>
          <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-muted">The demo runs on Hugging Face Spaces and loads only when you ask. If it has been idle it can take up to a minute to wake.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button type="button" onClick={() => setLoaded(true)} className="inline-flex h-11 items-center rounded-xl bg-fg px-5 text-[14px] font-medium text-bg transition hover:opacity-90">Load the live demo</button>
            <a href={SPACE_PAGE_URL} className="inline-flex h-11 items-center rounded-xl border border-border-strong px-5 text-[14px] font-medium text-fg no-underline">Open on Hugging Face ↗</a>
          </div>
        </div>
      </div>}
  </div>;
}
