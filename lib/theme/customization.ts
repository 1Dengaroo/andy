import { getAccent, type AccentSwatch } from './accents';
import { parseHex, rgbToHslTriplet, rgbToOklchTriplet } from './color';
import { evaluateAccent, pickForeground } from './contrast';
import { getTheme } from './theme-registry';
import type { AccentEvaluation, ThemeCustomization } from '@/lib/types';

/** localStorage key holding the JSON-serialized `ThemeCustomization`. */
export const CUSTOMIZATION_KEY = 'theme-customization';
export const CUSTOMIZATION_EVENT = 'theme-customization-change';

export const RADIUS_OPTIONS = [
  {
    id: 'sharp',
    name: 'Sharp',
    vars: { '--radius': '0px', '--card-radius': '0px', '--tag-radius': '0px' }
  },
  {
    id: 'round',
    name: 'Round',
    vars: { '--radius': '1rem', '--card-radius': '16px', '--tag-radius': '9999px' }
  }
] as const;

export type RadiusId = (typeof RADIUS_OPTIONS)[number]['id'];

export const DEFAULT_CUSTOMIZATION: ThemeCustomization = { accent: null, radius: null };

/** Every CSS variable the customizer may set inline on `<html>`; cleared before each apply. */
export const ACCENT_VAR_NAMES = [
  '--primary',
  '--primary-foreground',
  '--on-accent',
  '--ring',
  '--accent-primary',
  '--chart-1',
  '--sidebar-primary',
  '--sidebar-primary-foreground',
  '--sidebar-ring',
  '--cta-bg',
  '--cta-fg',
  '--cta-fg-muted',
  '--cta-fg-subtle',
  '--cta-btn-bg',
  '--cta-btn-bg-hover',
  '--cta-btn-border'
] as const;
const RADIUS_VAR_NAMES = ['--radius', '--card-radius', '--tag-radius'] as const;
export const MANAGED_VAR_NAMES: readonly string[] = [...ACCENT_VAR_NAMES, ...RADIUS_VAR_NAMES];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isRadiusId(value: unknown): value is RadiusId {
  return RADIUS_OPTIONS.some((r) => r.id === value);
}

/** Validates untrusted stored JSON; unknown or malformed fields fall back to the default. */
export function parseCustomization(raw: string | null): ThemeCustomization {
  if (!raw) return DEFAULT_CUSTOMIZATION;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return DEFAULT_CUSTOMIZATION;
  }
  if (!isRecord(data)) return DEFAULT_CUSTOMIZATION;
  const accent = typeof data.accent === 'string' && getAccent(data.accent) ? data.accent : null;
  const radius = isRadiusId(data.radius) ? data.radius : null;
  return { accent, radius };
}

export function isDefaultCustomization(c: ThemeCustomization): boolean {
  return c.accent === null && c.radius === null;
}

/** Hex of the swatch for the mode of the given theme. */
export function swatchColor(swatch: AccentSwatch, isDark: boolean): string {
  return isDark ? swatch.dark : swatch.light;
}

/** Contrast evaluation of a swatch on a theme, or null for an unknown theme/swatch. */
export function evaluateSwatch(themeId: string, accentId: string): AccentEvaluation | null {
  const theme = getTheme(themeId);
  const swatch = getAccent(accentId);
  if (!theme || !swatch) return null;
  const rgb = parseHex(swatchColor(swatch, theme.isDark));
  return rgb ? evaluateAccent(rgb, theme.surfaces) : null;
}

export function isAccentAvailable(themeId: string, accentId: string): boolean {
  return evaluateSwatch(themeId, accentId)?.eligible === true;
}

/** CSS variable values for an accent, with a contrast-checked foreground. Null if invalid. */
export function accentVars(
  accentId: string,
  isDark: boolean
): Record<(typeof ACCENT_VAR_NAMES)[number], string> | null {
  const swatch = getAccent(accentId);
  const rgb = swatch ? parseHex(swatchColor(swatch, isDark)) : null;
  if (!rgb) return null;
  const hsl = rgbToHslTriplet(rgb);
  const fg = rgbToHslTriplet(pickForeground(rgb).rgb);
  return {
    '--primary': hsl,
    '--primary-foreground': fg,
    '--on-accent': fg,
    '--ring': hsl,
    '--accent-primary': rgbToOklchTriplet(rgb),
    '--chart-1': hsl,
    '--sidebar-primary': hsl,
    '--sidebar-primary-foreground': fg,
    '--sidebar-ring': hsl,
    // CTA card sits on the accent: full-strength foreground, translucent button tinted by it.
    '--cta-bg': `hsl(${hsl})`,
    '--cta-fg': fg,
    '--cta-fg-muted': fg,
    '--cta-fg-subtle': fg,
    '--cta-btn-bg': '0 0% 0% / 0',
    '--cta-btn-bg-hover': `${fg} / 0.15`,
    '--cta-btn-border': `${fg} / 0.5`
  };
}

export function radiusVars(radiusId: string): Record<string, string> | null {
  return RADIUS_OPTIONS.find((r) => r.id === radiusId)?.vars ?? null;
}

/**
 * Inline CSS variables for a customization on a theme. An accent that fails the contrast checks
 * for this theme is skipped (the preset's own accent stays), but remains stored.
 */
export function resolveCustomizationVars(
  themeId: string,
  customization: ThemeCustomization
): Record<string, string> {
  const theme = getTheme(themeId);
  if (!theme) return {};
  const vars: Record<string, string> = {};
  if (customization.accent && isAccentAvailable(themeId, customization.accent)) {
    Object.assign(vars, accentVars(customization.accent, theme.isDark));
  }
  if (customization.radius) {
    Object.assign(vars, radiusVars(customization.radius));
  }
  return vars;
}

export function applyCustomization(
  root: HTMLElement,
  themeId: string,
  customization: ThemeCustomization
): void {
  for (const name of MANAGED_VAR_NAMES) root.style.removeProperty(name);
  for (const [name, value] of Object.entries(resolveCustomizationVars(themeId, customization))) {
    root.style.setProperty(name, value);
  }
}

export function readCustomization(): ThemeCustomization {
  try {
    return parseCustomization(localStorage.getItem(CUSTOMIZATION_KEY));
  } catch {
    return DEFAULT_CUSTOMIZATION;
  }
}

export function writeCustomization(customization: ThemeCustomization): void {
  try {
    if (isDefaultCustomization(customization)) localStorage.removeItem(CUSTOMIZATION_KEY);
    else localStorage.setItem(CUSTOMIZATION_KEY, JSON.stringify(customization));
  } catch {
    // Storage unavailable (private mode, quota): the change still applies for this session.
  }
  window.dispatchEvent(new Event(CUSTOMIZATION_EVENT));
}
