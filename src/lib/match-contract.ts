import { ChatError } from './chat-contract';

export const MIN_JOB_DESCRIPTION_CHARS = 80;
export const MAX_JOB_DESCRIPTION_CHARS = 8000;
export const MAX_MATCH_BODY_BYTES = 40000;

export const MATCH_STATUSES = ['strong', 'partial', 'gap'] as const;
export type MatchStatus = (typeof MATCH_STATUSES)[number];
export type MatchSource = { id: string; title: string; url: string };
export type MatchRequirement = { requirement: string; status: MatchStatus; evidence: string; sources: MatchSource[] };
export type MatchReport = { summary: string; requirements: MatchRequirement[] };
export type MatchResponse = { report: MatchReport; remainingSession: number };

export function parseMatchRequest(value: unknown): { jobDescription: string } {
  if (!value || typeof value !== 'object' || typeof (value as { jobDescription?: unknown }).jobDescription !== 'string') throw new ChatError(400, 'A job description is required');
  const jobDescription = (value as { jobDescription: string }).jobDescription.trim();
  if (jobDescription.length < MIN_JOB_DESCRIPTION_CHARS) throw new ChatError(400, 'Please paste a longer job description so the comparison has something to work with');
  if (jobDescription.length > MAX_JOB_DESCRIPTION_CHARS) throw new ChatError(400, `Job descriptions can be up to ${MAX_JOB_DESCRIPTION_CHARS.toLocaleString('en-US')} characters`);
  return { jobDescription };
}
