import { resumeHref } from './contact';

/** The one résumé URL to share: it stays the same when the PDF behind it is replaced under a new file name. */
export const RESUME_ROUTE = '/resume';
/** Matches "resume", "résumé" or "CV" as a word, but not "resumed" or "resumes". */
export const RESUME_QUERY = /(?<![\p{L}])(r[eé]sum[eé]|cv)(?![\p{L}])/iu;

// Short caching lets a replaced résumé show up within minutes without a deploy-time purge.
const REDIRECT_CACHE = 'public, max-age=300';

/** Redirects to the published résumé, or answers 404 when none is published, so no dead link can exist. */
export function resumeResponse(resume: string | undefined): Response {
  if (!resume) return new Response('No résumé is published yet.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(null, { status: 307, headers: { Location: resumeHref(resume), 'Cache-Control': REDIRECT_CACHE } });
}
