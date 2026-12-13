import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Guide } from '@/components/guide';
import { JobMatch } from '@/components/job-match';
import { pageMetadata } from '@/lib/server/site';
import { themeBootScript } from '@/lib/theme';
import { profile } from '@/content/portfolio';
import { RESUME_ROUTE } from '@/lib/resume';

export const metadata: Metadata = {
  ...pageMetadata('Vijay Sai Chigullapally — AI Full Stack Engineer', 'AI Full Stack Engineer building LLM products end to end: production AI features at NovaChat AI, ML research at UNT, and open-source developer tools like Megatron.', '/'),
  title: { default: 'Vijay Sai Chigullapally — AI Full Stack Engineer', template: '%s — Vijay Sai Chigullapally' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeBootScript }} /></head>
    <body className="font-sans"><Header resumeHref={profile.resume ? RESUME_ROUTE : undefined} />{children}<Footer /><Guide /><JobMatch /><Analytics /></body>
  </html>;
}
