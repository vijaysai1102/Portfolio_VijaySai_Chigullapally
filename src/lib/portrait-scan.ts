/** A halftone dot in unit coordinates (0..1) of the portrait, with tone 0..1 setting its size and opacity. */
export type PortraitDot = { x: number; y: number; tone: number };
export type ScanScene = { lineY: number; band: number; pointer: { x: number; y: number }; lensRadius: number };

const MIN_OPAQUE_ALPHA = 0.4;
const MIN_TONE = 0.12;
const TONE_GAIN = 1.15;
// The line starts above the frame and ends below it, so each sweep enters and leaves cleanly.
const SCAN_LEAD_IN = 0.15, SCAN_TRAVEL = 1.3;
const LENS_EDGE = '92%';

/** Samples RGBA pixels into dots: transparent pixels are skipped, darker pixels give larger dots. */
export function samplePortraitDots(pixels: Uint8ClampedArray, columns: number, rows: number): PortraitDot[] {
  if (pixels.length !== columns * rows * 4) throw new Error(`Pixel data does not match a ${columns}×${rows} size`);
  const dots: PortraitDot[] = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
    const index = (y * columns + x) * 4;
    if (pixels[index + 3] / 255 < MIN_OPAQUE_ALPHA) continue;
    const luminance = (0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2]) / 255;
    dots.push({ x: (x + 0.5) / columns, y: (y + 0.5) / rows, tone: Math.max(MIN_TONE, Math.min(1, (1 - luminance) * TONE_GAIN)) });
  }
  return dots;
}

/** Vertical position of the scan line, in pixels of a frame `height` tall: one sweep over `periodMs`, then parked below the frame. */
export function scanLineY(elapsedMs: number, periodMs: number, height: number): number {
  const progress = Math.min(1, Math.max(0, elapsedMs / periodMs));
  return (progress * SCAN_TRAVEL - SCAN_LEAD_IN) * height;
}

/** Dots appear inside the scan band and under the pointer lens; elsewhere the photo shows. */
export function dotVisible(x: number, y: number, scene: ScanScene): boolean {
  return Math.abs(y - scene.lineY) < scene.band * 0.7 || Math.hypot(x - scene.pointer.x, y - scene.pointer.y) < scene.lensRadius;
}

/** CSS mask for the photo: it hides a strip around the scan line and a circle under the pointer, where dots draw instead. */
export function photoMask(scene: ScanScene): string {
  const { lineY, band, pointer, lensRadius } = scene;
  const px = (value: number) => `${Math.round(value)}px`;
  const sweep = `linear-gradient(to bottom, #000 ${px(lineY - band)}, transparent ${px(lineY - band * 0.4)}, transparent ${px(lineY + band * 0.4)}, #000 ${px(lineY + band)})`;
  const lens = `radial-gradient(circle ${px(lensRadius)} at ${px(pointer.x)} ${px(pointer.y)}, transparent ${LENS_EDGE}, #000 100%)`;
  return `${sweep}, ${lens}`;
}
