'use client';
import { useEffect, useRef } from 'react';
import { PORTRAIT_HALFTONE } from '@/content/portrait-halftone';

const MAX_LEVEL = 15;
const DEVELOP_MS = 1600;
const SCAN_PERIOD_MS = 7000;
const POINTER_RADIUS = 64;
const SCAN_BAND = 0.06;

type Dot = { x: number; y: number; level: number; delay: number };

/** Precomputed, resolution-independent dot grid in unit coordinates (0..1). */
function buildDots(): Dot[] {
  const { cols, rows, levels } = PORTRAIT_HALFTONE;
  const dots: Dot[] = [];
  for (let index = 0; index < levels.length; index++) {
    const level = parseInt(levels[index], 16);
    if (!level) continue;
    const x = ((index % cols) + 0.5) / cols;
    const y = (Math.floor(index / cols) + 0.5) / rows;
    dots.push({ x, y, level, delay: Math.hypot(x - 0.5, y - 0.38) * 0.9 });
  }
  return dots;
}

function readColors() {
  const style = getComputedStyle(document.documentElement);
  return { ink: style.getPropertyValue('--fg').trim() || '#20221f', accent: style.getPropertyValue('--accent-text').trim() || '#3f6212' };
}

const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

export function HalftonePortrait({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const dots = buildDots();
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -1e4, y: -1e4 };
    let colors = readColors();
    let width = 0, height = 0, frame = 0, visible = true;
    const start = performance.now();

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width; height = bounds.height;
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (now: number) => {
      const { cols } = PORTRAIT_HALFTONE;
      const cell = width / cols;
      const elapsed = reduceMotion ? Infinity : now - start;
      const scan = reduceMotion ? -1 : ((now - start) % SCAN_PERIOD_MS) / SCAN_PERIOD_MS * 1.3 - 0.15;
      context.clearRect(0, 0, width, height);
      for (const dot of dots) {
        const developed = Math.min(1, Math.max(0, (elapsed / DEVELOP_MS - dot.delay) / 0.45));
        if (!developed) continue;
        const px = dot.x * width, py = dot.y * height;
        const near = Math.max(0, 1 - Math.hypot(px - pointer.x, py - pointer.y) / POINTER_RADIUS);
        const scanned = Math.max(0, 1 - Math.abs(dot.y - scan) / SCAN_BAND);
        const radius = (cell / 2) * Math.sqrt(dot.level / MAX_LEVEL) * easeOut(developed) * (1 + near * 0.55);
        const highlight = Math.max(near, scanned * 0.85);
        context.globalAlpha = 0.25 + 0.75 * (dot.level / MAX_LEVEL);
        context.fillStyle = highlight > 0.35 ? colors.accent : colors.ink;
        context.beginPath();
        context.arc(px, py, Math.max(0.35, radius), 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };
    const loop = (now: number) => {
      draw(now);
      if (visible && !reduceMotion) frame = requestAnimationFrame(loop);
    };
    const restart = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(loop); };

    resize();
    restart();
    const resizeObserver = new ResizeObserver(() => { resize(); draw(performance.now()); });
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart(); });
    visibility.observe(canvas);
    const themeObserver = new MutationObserver(() => { colors = readColors(); draw(performance.now()); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left; pointer.y = event.clientY - bounds.top;
      if (reduceMotion) draw(performance.now());
    };
    const onLeave = () => { pointer.x = -1e4; pointer.y = -1e4; if (reduceMotion) draw(performance.now()); };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect(); visibility.disconnect(); themeObserver.disconnect();
      canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <canvas ref={canvasRef} role="img" aria-label={label} className="block size-full touch-pan-y" />;
}
