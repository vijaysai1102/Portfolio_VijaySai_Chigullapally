'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { dotVisible, photoMask, samplePortraitDots, scanLineY, type PortraitDot, type ScanScene } from '@/lib/portrait-scan';

const DOT_COLUMNS = 74;
// A single intro sweep: a looping band kept crossing the face, which reads as a censor bar in a first impression.
const SCAN_PERIOD_MS = 3200;
const BAND_SHARE = 0.07;          // half-height of the scan band, as a share of the portrait height
const LENS_RADIUS = 46;
const MAX_PIXEL_RATIO = 2;
const SCAN_LINE_COLOUR = '197 248 42';   // the lime accent, the same in both themes
const OFFSCREEN = -1e4;

type Props = { src: string; alt: string; width: number; height: number; sizes: string };

function readDotColour() {
  return getComputedStyle(document.documentElement).getPropertyValue('--accent-text').trim() || '#3f6212';
}

function applyMask(image: HTMLImageElement, value: string) {
  image.style.setProperty('mask-image', value);
  image.style.setProperty('-webkit-mask-image', value);
  image.style.setProperty('mask-composite', 'intersect');
  image.style.setProperty('-webkit-mask-composite', 'source-in');
}

/** Samples the loaded portrait into dots; a canvas that cannot be read leaves the photo without the scan. */
function sampleImage(image: HTMLImageElement): PortraitDot[] {
  const rows = Math.round(DOT_COLUMNS * image.naturalHeight / image.naturalWidth);
  const scratch = document.createElement('canvas');
  scratch.width = DOT_COLUMNS; scratch.height = rows;
  const context = scratch.getContext('2d', { willReadFrequently: true });
  if (!context) return [];
  context.drawImage(image, 0, 0, DOT_COLUMNS, rows);
  try { return samplePortraitDots(context.getImageData(0, 0, DOT_COLUMNS, rows).data, DOT_COLUMNS, rows); }
  catch (error) { console.warn('Portrait scan disabled: the image could not be sampled.', error); return []; }
}

/** The cut-out portrait with a one-time scan band and a pointer lens that reveal its halftone dot layer. */
export function ScannedPortrait({ src, alt, width, height, sizes }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current, image = imageRef.current, canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!wrapper || !image || !canvas || !context) return;
    // Reduced motion keeps the still photo: no sweep and no lens.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: OFFSCREEN, y: OFFSCREEN };
    let start = performance.now();
    let dots: PortraitDot[] = [], dotColour = readDotColour();
    let boxWidth = 0, boxHeight = 0, frame = 0, visible = true;

    const resize = () => {
      const bounds = wrapper.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      boxWidth = bounds.width; boxHeight = bounds.height;
      canvas.width = Math.round(boxWidth * ratio); canvas.height = Math.round(boxHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const drawLine = (y: number) => {
      const glow = context.createLinearGradient(0, y - 18, 0, y + 2);
      glow.addColorStop(0, `rgb(${SCAN_LINE_COLOUR} / 0)`); glow.addColorStop(1, `rgb(${SCAN_LINE_COLOUR} / 0.28)`);
      context.fillStyle = glow; context.fillRect(0, y - 18, boxWidth, 20);
      context.fillStyle = `rgb(${SCAN_LINE_COLOUR} / 0.8)`; context.fillRect(0, y - 1, boxWidth, 2);
    };
    const draw = (now: number) => {
      const band = BAND_SHARE * boxHeight;
      const scene: ScanScene = { lineY: scanLineY(now - start, SCAN_PERIOD_MS, boxHeight), band, pointer, lensRadius: LENS_RADIUS };
      context.clearRect(0, 0, boxWidth, boxHeight);
      if (!dots.length) return;
      applyMask(image, photoMask(scene));
      const cell = boxWidth / DOT_COLUMNS;
      context.fillStyle = dotColour;
      for (const dot of dots) {
        const x = dot.x * boxWidth, y = dot.y * boxHeight;
        if (!dotVisible(x, y, scene)) continue;
        context.globalAlpha = 0.35 + 0.65 * dot.tone;
        context.beginPath();
        context.arc(x, y, Math.max(0.5, cell * 0.48 * Math.sqrt(dot.tone)), 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      drawLine(scene.lineY + band * 0.4);
    };
    const sweepRunning = (now: number) => now - start < SCAN_PERIOD_MS;
    const pointerInside = () => pointer.x !== OFFSCREEN;
    // After the sweep the loop idles; pointer movement wakes it for the lens, and leaving clears the last frame.
    const loop = (now: number) => {
      draw(now);
      if (visible && (sweepRunning(now) || pointerInside())) frame = requestAnimationFrame(loop);
    };
    const restart = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(loop); };
    // The sweep starts when the photo is ready, so a slow image load does not swallow it.
    const begin = () => { dots = sampleImage(image); resize(); start = performance.now(); restart(); };

    if (image.complete && image.naturalWidth) begin(); else image.addEventListener('load', begin, { once: true });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart(); });
    visibility.observe(wrapper);
    const themeObserver = new MutationObserver(() => { dotColour = readDotColour(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onMove = (event: PointerEvent) => {
      const bounds = wrapper.getBoundingClientRect(), wasInside = pointerInside();
      pointer.x = event.clientX - bounds.left; pointer.y = event.clientY - bounds.top;
      if (!wasInside) restart();
    };
    const onLeave = () => { pointer.x = OFFSCREEN; pointer.y = OFFSCREEN; restart(); };
    wrapper.addEventListener('pointermove', onMove);
    wrapper.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      image.removeEventListener('load', begin);
      resizeObserver.disconnect(); visibility.disconnect(); themeObserver.disconnect();
      wrapper.removeEventListener('pointermove', onMove); wrapper.removeEventListener('pointerleave', onLeave);
      applyMask(image, 'none');
    };
  }, []);

  return <div ref={wrapperRef} className="absolute bottom-0 left-1/2 h-[114%] -translate-x-1/2 touch-pan-y" style={{ aspectRatio: `${width} / ${height}` }}>
    <Image ref={imageRef} src={src} alt={alt} fill priority sizes={sizes} className="object-contain object-bottom" />
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
  </div>;
}
