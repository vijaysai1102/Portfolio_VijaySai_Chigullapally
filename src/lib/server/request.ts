import { ChatError, MAX_BODY_BYTES, parseChatRequest } from '../chat-contract';

/** Reads a same-origin JSON body with a hard byte limit; shared by the guide and job-match endpoints. */
export async function readJsonBody(request: Request, maxBytes: number): Promise<unknown> {
  let origin: URL;
  try { origin = new URL(request.headers.get('origin') ?? ''); }
  catch { throw new ChatError(403, 'This request must come from the portfolio'); }
  // Next may normalize the internal URL hostname; the browser's Host retains the requested authority.
  if (!['http:', 'https:'].includes(origin.protocol) || origin.host !== request.headers.get('host')) throw new ChatError(403, 'This request must come from the portfolio');
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new ChatError(415, 'JSON input is required');
  if (!request.body) throw new ChatError(400, 'A request body is required');
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const result = await reader.read();
      if (result.done) break;
      bytes += result.value.byteLength;
      if (bytes > maxBytes) { await reader.cancel(); throw new ChatError(413, 'The request is too large'); }
      text += decoder.decode(result.value, { stream: true });
    }
  } finally { reader.releaseLock(); }
  text += decoder.decode();
  try { return JSON.parse(text); } catch { throw new ChatError(400, 'The request format is invalid'); }
}

export async function readChatRequest(request: Request) {
  return parseChatRequest(await readJsonBody(request, MAX_BODY_BYTES));
}
