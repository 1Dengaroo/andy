export interface BookmarkLink {
  title: string;
  url: string;
  image: string;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  location: string;
  dateRange: string;
  description?: string;
  link: BookmarkLink;
}

export type ThemeMode = 'light' | 'dark';

/** HSL space-separated triplets (`h s% l%`), the same format the theme CSS tokens use. */
export interface ThemeSurfaces {
  background: string;
  card: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  description: string;
  isDark: boolean;
  previewColors: [string, string, string];
  /** Preset this theme belongs to; equals `id` for presets, differs for hidden mode variants. */
  presetId: string;
  /** Surfaces an accent must stay legible on. Mirrors `--background` / `--card` in the CSS. */
  surfaces: ThemeSurfaces;
  /** Theme id to use for each mode. A missing mode means the preset is single-mode. */
  variants: Partial<Record<ThemeMode, string>>;
}

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface AccentEvaluation {
  /** Which foreground reads best on the accent. */
  foreground: 'light' | 'dark';
  foregroundRatio: number;
  backgroundRatio: number;
  cardRatio: number;
  /** Accent reaches 3:1 against the background and card (UI components, focus rings). */
  ui: boolean;
  /** Accent reaches 4.5:1 against the background and card (it is also used as text). */
  text: boolean;
  /** The chosen foreground reaches 4.5:1 on the accent. */
  foregroundOk: boolean;
  /** Safe to offer for this theme. */
  eligible: boolean;
}

/** `null` means "use the preset's own value". */
export interface ThemeCustomization {
  accent: string | null;
  radius: string | null;
}
