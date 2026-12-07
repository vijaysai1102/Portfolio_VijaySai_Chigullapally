import { ChatError } from '@/lib/chat-contract';
import { MAX_MATCH_BODY_BYTES, parseMatchRequest, type MatchResponse } from '@/lib/match-contract';
import { matchPrompt, parseMatchReport } from '@/lib/match';
import { aiConfigured, aiErrorMessage } from '@/lib/server/ai';
import { streamGemini } from '@/lib/server/gemini';
import { readJsonBody } from '@/lib/server/request';
import { reserveUsage, usageConfig, usageSession } from '@/lib/server/usage';

export const runtime = 'nodejs';
export const maxDuration = 30;
const MATCH_OUTPUT_TOKENS = 2000;
const MATCH_OUTPUT_CHARS = 12000;
const noStore = { 'Cache-Control': 'no-store' };

/* Lives under /api/chat so the quota session cookie, and therefore the per-visitor limit, is shared with the guide. */
export async function POST(request: Request) {
  try {
    const { jobDescription } = parseMatchRequest(await readJsonBody(request, MAX_MATCH_BODY_BYTES));
    if (!aiConfigured()) throw new ChatError(503, 'The AI features are offline right now. Every project is still available through the links.');
    const session = usageSession(request);
    const allowance = await reserveUsage(usageConfig(), session.id, fetch, new Date(), request.signal);
    const prompt = matchPrompt(jobDescription);
    let raw = '';
    for await (const event of streamGemini({
      apiKey: process.env.GEMINI_API_KEY!, model: process.env.GEMINI_MODEL!, system: prompt.system,
      messages: [{ role: 'user', text: prompt.user }], signal: request.signal, json: true,
      maxOutputTokens: MATCH_OUTPUT_TOKENS, maxTextChars: MATCH_OUTPUT_CHARS,
    })) if (event.type === 'token') raw += event.text;
    const body: MatchResponse = { report: parseMatchReport(raw), remainingSession: allowance.remainingSession };
    return Response.json(body, { headers: { ...noStore, 'Set-Cookie': session.cookie } });
  } catch (error) {
    return Response.json({ error: aiErrorMessage(error) }, { status: error instanceof ChatError ? error.status : 503, headers: noStore });
  }
}
