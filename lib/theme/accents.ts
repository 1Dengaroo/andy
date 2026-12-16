export const ACCENT_SWATCHES = [
  { id: 'rose', name: 'Rose', light: '#be123c', dark: '#fb7185' },
  { id: 'orange', name: 'Orange', light: '#c2410c', dark: '#fb923c' },
  { id: 'amber', name: 'Amber', light: '#92400e', dark: '#fbbf24' },
  { id: 'green', name: 'Green', light: '#15803d', dark: '#4ade80' },
  { id: 'teal', name: 'Teal', light: '#0f766e', dark: '#2dd4bf' },
  { id: 'blue', name: 'Blue', light: '#1d4ed8', dark: '#60a5fa' },
  { id: 'violet', name: 'Violet', light: '#6d28d9', dark: '#a78bfa' },
  { id: 'mono', name: 'Mono', light: '#171717', dark: '#fafafa' }
] as const;

export type AccentId = (typeof ACCENT_SWATCHES)[number]['id'];

export type AccentSwatch = (typeof ACCENT_SWATCHES)[number];

export function getAccent(id: string): AccentSwatch | undefined {
  return ACCENT_SWATCHES.find((s) => s.id === id);
}
