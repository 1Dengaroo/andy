import type { ThemeDefinition } from '@/lib/types';

export type { ThemeDefinition };

export const themes: ThemeDefinition[] = [
  {
    id: 'system',
    name: 'System',
    description: 'Follows OS preference',
    isDark: false,
    previewColors: ['oklch(0.97 0 0)', 'oklch(0.5 0 0)', 'oklch(0.15 0 0)'],
    presetId: 'light',
    surfaces: { background: '0 0% 97%', card: '0 0% 100%' },
    variants: { light: 'light', dark: 'dark' }
  },
  {
    id: 'light',
    name: 'Light',
    description: 'Cool blue-gray & red',
    isDark: false,
    previewColors: ['oklch(0.94 0.005 240)', 'oklch(0.4 0.13 12)', 'oklch(0.1 0.005 250)'],
    presetId: 'light',
    surfaces: { background: '216 14% 94%', card: '0 0% 100%' },
    variants: { light: 'light', dark: 'dark' }
  },
  {
    id: 'dark',
    name: 'Dark',
    description: 'Slate & burgundy',
    isDark: true,
    previewColors: ['oklch(0.17 0.01 260)', 'oklch(0.62 0.14 360)', 'oklch(0.93 0.005 260)'],
    presetId: 'dark',
    surfaces: { background: '0 0% 7%', card: '0 0% 10%' },
    variants: { light: 'light', dark: 'dark' }
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'White & minimal',
    isDark: false,
    previewColors: ['oklch(1 0 0)', 'oklch(0.1 0 0)', 'oklch(0.55 0 0)'],
    presetId: 'minimal',
    surfaces: { background: '0 0% 100%', card: '0 0% 100%' },
    variants: { light: 'minimal', dark: 'minimal-dark' }
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    description: 'Blocky & crafted',
    isDark: true,
    previewColors: ['oklch(0.22 0.01 60)', 'oklch(0.58 0.15 145)', 'oklch(0.52 0.08 75)'],
    presetId: 'minecraft',
    surfaces: { background: '25 20% 9%', card: '25 8% 16%' },
    variants: { dark: 'minecraft' }
  },
  {
    id: 'spotify',
    name: 'Spotify',
    description: 'Matte black & green',
    isDark: true,
    previewColors: ['oklch(0.16 0.003 0)', 'oklch(0.7 0.2 145)', 'oklch(0.98 0 0)'],
    presetId: 'spotify',
    surfaces: { background: '0 0% 7%', card: '0 0% 10%' },
    variants: { dark: 'spotify' }
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Dark sand & terracotta',
    isDark: true,
    previewColors: ['oklch(0.18 0.015 50)', 'oklch(0.65 0.15 45)', 'oklch(0.92 0.01 70)'],
    presetId: 'claude',
    surfaces: { background: '25 15% 8%', card: '25 12% 13%' },
    variants: { light: 'claude-light', dark: 'claude' }
  },
  {
    id: 'minimal-dark',
    name: 'Minimal (dark)',
    description: 'Black & minimal',
    isDark: true,
    previewColors: ['oklch(0.15 0 0)', 'oklch(0.97 0 0)', 'oklch(0.65 0 0)'],
    presetId: 'minimal',
    surfaces: { background: '0 0% 6%', card: '0 0% 9%' },
    variants: { light: 'minimal', dark: 'minimal-dark' }
  },
  {
    id: 'claude-light',
    name: 'Claude (light)',
    description: 'Warm cream & terracotta',
    isDark: false,
    previewColors: ['oklch(0.96 0.015 85)', 'oklch(0.55 0.14 40)', 'oklch(0.25 0.015 50)'],
    presetId: 'claude',
    surfaces: { background: '45 35% 95%', card: '0 0% 100%' },
    variants: { light: 'claude-light', dark: 'claude' }
  }
];

/** Selectable presets (variants such as `minimal-dark` belong to a preset and are not listed). */
export const presets = themes.filter((t) => t.id !== 'system' && t.presetId === t.id);

export const themeIds = themes.map((t) => t.id);

export function getTheme(id: string): ThemeDefinition | undefined {
  return themes.find((t) => t.id === id);
}

/** Themes whose background canvas uses the light palette (`minimal` intentionally keeps the dark one). */
const LIGHT_CANVAS_THEMES: readonly string[] = ['light', 'dotcom', 'claude-light'];

export function usesLightCanvas(id: string | undefined): boolean {
  return id !== undefined && LIGHT_CANVAS_THEMES.includes(id);
}
