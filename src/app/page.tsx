import { Hero } from '@/components/hero';
import { Stats } from '@/components/stats';
import { Experience } from '@/components/experience';
import { Work } from '@/components/work';
import { LiveDemos } from '@/components/live-demos';
import { About } from '@/components/about';
import { Contact } from '@/components/contact';

/* Experience leads: a current production role with measured outcomes is what a recruiter checks first. */
export default function Home() {
  return <main id="main" tabIndex={-1} className="outline-none">
    <Hero />
    <div className="mx-auto w-[min(1180px,calc(100%-40px))]"><Stats /><Experience /><Work /><LiveDemos /><About /><Contact /></div>
  </main>;
}
