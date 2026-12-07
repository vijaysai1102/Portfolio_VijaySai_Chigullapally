'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { MAX_MESSAGE_CHARS } from '@/lib/chat-contract';
import { projects } from '@/content/portfolio';
import { GUIDE_ASK_EVENT, guideQuestion } from '@/lib/guide-bridge';
import type { GuideAction } from '@/lib/guide-actions';
import { useGuide } from './use-guide';
import { useDemoView } from './use-demo-view';
import { GuideMessage } from './guide-turn';

type Availability = 'checking' | 'online' | 'offline' | 'error';
const HEALTH_TIMEOUT_MS = 5000;
const NEAR_BOTTOM_PX = 80;
const HOME_SUGGESTIONS = ['What did Vijay build at NovaChat AI?', 'What is his strongest machine learning project?', 'How does Megatron work?', 'Which certifications does he hold?'];
const projectSuggestions = (title: string) => [`Explain ${title} in two sentences.`, `Which decisions mattered most in ${title}?`, `What are the limitations of ${title}?`];

const STATUS: Record<Availability, { label: string; dot: string }> = {
  checking: { label: 'Connecting', dot: 'bg-amber-400' },
  online: { label: 'Online', dot: 'bg-[#22c55e]' },
  offline: { label: 'Offline', dot: 'bg-faint' },
  error: { label: 'Unavailable', dot: 'bg-faint' },
};

export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const healthRequest = useRef<AbortController | null>(null);
  const nearBottom = useRef(true);
  const pendingQuestion = useRef<string | undefined>(undefined);
  const launchFromEvent = useRef<(question?: string) => void>(() => {});
  const [availability, setAvailability] = useState<Availability>('checking');
  const [draft, setDraft] = useState('');
  const guide = useGuide();
  const titleId = useId();
  const inputId = useId();
  const pathname = usePathname();
  const project = projects.find(item => pathname === `/projects/${item.id}`);
  const currentView = useDemoView();
  const context = { currentProject: project?.id, ...(project?.id === 'megatron' ? { currentView } : {}) };
  const online = availability === 'online';
  const canSend = online && guide.remaining !== 0;
  const suggestions = project ? projectSuggestions(project.title) : HOME_SUGGESTIONS;
  const latestAnswerId = guide.messages.findLast(turn => turn.role === 'assistant')?.id;

  useEffect(() => () => healthRequest.current?.abort(), []);
  useEffect(() => { if (nearBottom.current && log.current) log.current.scrollTop = log.current.scrollHeight; }, [guide.messages]);

  async function checkAvailability() {
    healthRequest.current?.abort();
    const controller = new AbortController(); healthRequest.current = controller;
    setAvailability('checking');
    try {
      const response = await fetch('/api/chat', { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(HEALTH_TIMEOUT_MS)]), cache: 'no-store' });
      if (!response.ok) throw new Error('Guide unavailable');
      const status = await response.json();
      if (controller.signal.aborted) return;
      const available = status.available === true;
      setAvailability(available ? 'online' : 'offline');
      const question = pendingQuestion.current;
      pendingQuestion.current = undefined;
      if (available && question && !guide.busy) { nearBottom.current = true; void guide.send(question, context); }
    } catch { if (!controller.signal.aborted) setAvailability('error'); }
  }
  function send(text = draft) {
    if (!canSend || guide.busy || !text.trim()) return;
    nearBottom.current = true;
    void guide.send(text, context);
    setDraft('');
  }
  function launch(question?: string) {
    if (question && dialog.current?.open && online) { send(question); return; }
    pendingQuestion.current = question;
    if (!dialog.current?.open) dialog.current?.showModal();
    void checkAvailability();
  }
  useEffect(() => { launchFromEvent.current = launch; });
  useEffect(() => {
    const onAsk = (event: Event) => launchFromEvent.current(guideQuestion(event));
    window.addEventListener(GUIDE_ASK_EVENT, onAsk);
    return () => window.removeEventListener(GUIDE_ASK_EVENT, onAsk);
  }, []);
  function close() { dialog.current?.close(); }
  function followAction(action: GuideAction, event: React.MouseEvent<HTMLAnchorElement>) {
    close();
    // Same-page demo views change through the hash so the sample explorer updates without a navigation.
    if (pathname === '/projects/megatron' && action.id.startsWith('demo-')) {
      event.preventDefault();
      window.location.hash = new URL(action.href, window.location.href).hash;
    }
  }
  const status = STATUS[availability];

  return <dialog ref={dialog} aria-labelledby={titleId} onClose={() => {
    // The close event is queued; if the guide was reopened meanwhile, keep the new request alive.
    if (dialog.current?.open) return;
    healthRequest.current?.abort(); guide.stop();
  }}
    className="fixed inset-x-0 bottom-0 top-auto m-0 flex h-[88dvh] max-h-none w-full max-w-none flex-col overflow-hidden rounded-t-3xl border border-border-strong bg-surface p-0 text-fg shadow-soft [&:not([open])]:hidden backdrop:bg-black/25 backdrop:backdrop-blur-[2px] open:motion-safe:animate-[guide-in_.28s_cubic-bezier(.2,.7,.2,1)] sm:inset-y-4 sm:left-auto sm:right-4 sm:h-auto sm:w-[440px] sm:rounded-3xl">
    <header className="flex items-center gap-3 border-b border-border px-5 py-4">
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-accent text-[16px] text-accent-ink">✦</span>
      <div className="min-w-0 flex-1">
        <h2 id={titleId} className="m-0 text-[15.5px] font-semibold leading-tight tracking-[-0.01em] text-fg">Ask about Vijay’s work</h2>
        <p role="status" className="m-0 mt-1 flex items-center gap-1.5 font-mono text-[11px] leading-none text-faint">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${status.dot}`} />{guide.busy ? 'Searching the portfolio…' : status.label}{project ? ` · ${project.title}` : ''}
        </p>
      </div>
      <button type="button" onClick={close} aria-label="Close guide" className="grid size-9 place-items-center rounded-xl text-muted transition hover:bg-surface-2 hover:text-fg">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </header>

    <div ref={log} role="log" aria-label="Portfolio conversation" aria-live="polite" aria-relevant="additions"
      onScroll={() => { if (log.current) nearBottom.current = log.current.scrollHeight - log.current.scrollTop - log.current.clientHeight < NEAR_BOTTOM_PX; }}
      className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 py-5">
      {!guide.messages.length && <div>
        <h3 className="m-0 text-[22px] font-semibold leading-tight tracking-[-0.025em] text-fg">A grounded way <em className="font-serif font-normal text-accent-text">to look around.</em></h3>
        <p className="m-0 mt-2 text-[14px] leading-relaxed text-muted">{online
          ? 'Answers come only from this site’s evidence and cite their sources. Ask about a project, a decision, or Vijay’s experience.'
          : availability === 'checking' ? 'Connecting to the guide…' : 'The AI guide is offline right now. Every project is still one click away below.'}</p>
        {online && <div className="mt-5 grid gap-2">
          {suggestions.map(suggestion => <button key={suggestion} type="button" onClick={() => send(suggestion)} disabled={!canSend || guide.busy}
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-2 px-3.5 py-2.5 text-left text-[13.5px] text-fg transition hover:border-border-strong disabled:opacity-50">
            {suggestion}<span aria-hidden="true" className="text-faint">→</span></button>)}
        </div>}
        <p className="m-0 mb-2 mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">Case studies</p>
        <div className="flex flex-wrap gap-1.5">
          {projects.map(item => <Link key={item.id} href={`/projects/${item.id}`} onClick={close}
            className="inline-flex h-8 items-center rounded-full border border-border px-3 text-[12.5px] text-muted no-underline transition hover:border-border-strong hover:text-fg">{item.title} ↗</Link>)}
        </div>
        {(availability === 'offline' || availability === 'error') && <button type="button" onClick={() => void checkAvailability()}
          className="mt-5 text-[13px] font-medium text-accent-text underline-offset-4 hover:underline">Check availability again</button>}
      </div>}
      {guide.messages.map(turn => <GuideMessage key={turn.id} turn={turn} isLatestAnswer={turn.id === latestAnswerId}
        canRegenerate={canSend && !guide.busy} onRegenerate={() => guide.retry(context)} onNavigate={close} onAction={followAction} />)}
    </div>

    {guide.error && <div role="alert" className="mx-5 mb-3 flex items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-[13px] text-fg">
      <span>{guide.error}</span>
      {online && <button type="button" onClick={() => guide.retry(context)} disabled={guide.busy || !canSend} className="shrink-0 font-medium text-accent-text underline-offset-4 hover:underline disabled:opacity-50">Retry</button>}
    </div>}

    <form onSubmit={event => { event.preventDefault(); send(); }} className="border-t border-border px-4 pb-4 pt-3">
      <label htmlFor={inputId} className="sr-only">Ask about the portfolio</label>
      <div className="flex items-end gap-2 rounded-2xl border border-border-strong bg-bg px-3 py-2 transition focus-within:border-accent-text focus-within:shadow-[0_0_0_3px_var(--accent-soft)]">
        <textarea id={inputId} rows={2} maxLength={MAX_MESSAGE_CHARS} disabled={!canSend} value={draft} onChange={event => setDraft(event.target.value)}
          placeholder={online ? (guide.remaining === 0 ? 'Session limit reached.' : 'Ask anything about the work…') : 'The guide is offline.'}
          onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); send(); } }}
          className="max-h-40 min-h-11 flex-1 resize-none border-0 bg-transparent py-1.5 text-[14.5px] leading-relaxed text-fg outline-none placeholder:text-faint disabled:cursor-not-allowed" />
        {guide.busy
          ? <button type="button" onClick={guide.stop} aria-label="Stop the answer" className="mb-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-fg text-bg"><span aria-hidden="true" className="size-3 rounded-[3px] bg-bg" /></button>
          : <button type="submit" aria-label="Send" disabled={!canSend || !draft.trim()} className="mb-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-fg text-bg transition hover:opacity-90 disabled:opacity-30">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 px-1 font-mono text-[11px] text-faint">
        <span>{guide.remaining === null ? 'Enter to send · Shift+Enter for a new line' : guide.remaining ? `${guide.remaining} questions left this session` : 'Session limit reached. The links still work.'}</span>
        <button type="button" onClick={guide.reset} disabled={!guide.messages.length && !guide.busy} className="text-faint transition hover:text-fg disabled:opacity-40">Reset</button>
      </div>
      <p className="m-0 mt-1.5 px-1 text-[11px] leading-snug text-faint">Questions are sent to Google Gemini. The conversation stays in this tab until you reset or reload.</p>
    </form>
  </dialog>;
}
