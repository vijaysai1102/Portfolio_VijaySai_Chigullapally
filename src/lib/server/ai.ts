import { ChatError } from '../chat-contract';
import { usageConfigured } from './usage';

/** Generation requires both release flags, provider settings and durable usage limits; anything missing fails closed. */
export const aiConfigured = () => process.env.AI_ENABLED === 'true' && process.env.AI_RELEASE_APPROVED === 'true'
  && Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL) && usageConfigured();

export const aiErrorMessage = (error: unknown) => error instanceof ChatError ? error.message
  : error instanceof Error && error.name === 'TimeoutError' ? 'The guide took too long. Please try again.'
  : 'The guide is unavailable. Please try again later.';
