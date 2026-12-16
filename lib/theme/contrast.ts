import type { AccentEvaluation, Rgb, ThemeSurfaces } from '@/lib/types';
import { parseHslTriplet } from './color';

/** WCAG 2.2 thresholds. */
export const UI_CONTRAST_MIN = 3;
export const TEXT_CONTRAST_MIN = 4.5;

export const FOREGROUND_LIGHT: Rgb = { r: 255, g: 255, b: 255 };
export const FOREGROUND_DARK: Rgb = { r: 10, g: 10, b: 10 };

const linearize = (channel: number): number => {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

export function relativeLuminance({ r, g, b }: Rgb): number {
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Picks near-black or white, whichever reads better on the accent. */
export function pickForeground(accent: Rgb): { kind: 'light' | 'dark'; rgb: Rgb; ratio: number } {
  const light = contrastRatio(accent, FOREGROUND_LIGHT);
  const dark = contrastRatio(accent, FOREGROUND_DARK);
  return light >= dark
    ? { kind: 'light', rgb: FOREGROUND_LIGHT, ratio: light }
    : { kind: 'dark', rgb: FOREGROUND_DARK, ratio: dark };
}

/**
 * Checks an accent against a theme's surfaces. `eligible` requires the accent to clear 3:1 as
 * a UI color, 4.5:1 as text (`--primary` doubles as link/label text), and a 4.5:1 foreground.
 * Returns null when a surface triplet is malformed.
 */
export function evaluateAccent(accent: Rgb, surfaces: ThemeSurfaces): AccentEvaluation | null {
  const background = parseHslTriplet(surfaces.background);
  const card = parseHslTriplet(surfaces.card);
  if (!background || !card) return null;

  const foreground = pickForeground(accent);
  const backgroundRatio = contrastRatio(accent, background);
  const cardRatio = contrastRatio(accent, card);
  const lowest = Math.min(backgroundRatio, cardRatio);
  const ui = lowest >= UI_CONTRAST_MIN;
  const text = lowest >= TEXT_CONTRAST_MIN;
  const foregroundOk = foreground.ratio >= TEXT_CONTRAST_MIN;

  return {
    foreground: foreground.kind,
    foregroundRatio: foreground.ratio,
    backgroundRatio,
    cardRatio,
    ui,
    text,
    foregroundOk,
    eligible: ui && text && foregroundOk
  };
}
