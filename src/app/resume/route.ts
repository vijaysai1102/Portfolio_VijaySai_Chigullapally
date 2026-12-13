import { profile } from '@/content/portfolio';
import { resumeResponse } from '@/lib/resume';

export function GET() {
  return resumeResponse(profile.resume);
}
