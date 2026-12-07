export const GUIDE_ASK_EVENT = 'portfolio:guide-ask';

export type GuideAskDetail = { question?: string };

/** Opens the guide from anywhere on the page, optionally sending a question once the guide is online. */
export function askGuide(question?: string) {
  const trimmed = question?.trim();
  window.dispatchEvent(new CustomEvent<GuideAskDetail>(GUIDE_ASK_EVENT, { detail: trimmed ? { question: trimmed } : {} }));
}

export function guideQuestion(event: Event): string | undefined {
  const detail = (event as CustomEvent<GuideAskDetail>).detail;
  return typeof detail?.question === 'string' && detail.question.trim() ? detail.question.trim() : undefined;
}

export const JOB_MATCH_EVENT = 'portfolio:job-match';

/** Opens the job-description fit check from anywhere on the page. */
export function openJobMatch() {
  window.dispatchEvent(new CustomEvent(JOB_MATCH_EVENT));
}