'use client';
import { useEffect, useRef } from 'react';

/** Rail whose accent fill follows reading progress (tracing-beam pattern); purely decorative. */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      if (!container.current || !fill.current) return;
      const bounds = container.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - bounds.top) / bounds.height));
      fill.current.style.transform = `scaleY(${progress})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div ref={container} className="relative pl-11">
    <div aria-hidden="true" className="absolute bottom-2 left-[13px] top-2 w-0.5 rounded-full bg-border" />
    <div ref={fill} aria-hidden="true" className="absolute bottom-2 left-[13px] top-2 w-0.5 origin-top scale-y-0 rounded-full bg-gradient-to-b from-accent-text to-transparent motion-reduce:hidden" />
    {children}
  </div>;
}
