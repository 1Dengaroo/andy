import { ACCENT_SWATCHES } from './accents';
import {
  ACCENT_VAR_NAMES,
  CUSTOMIZATION_KEY,
  RADIUS_OPTIONS,
  accentVars,
  isAccentAvailable
} from './customization';
import { themes } from './theme-registry';

/**
 * Builds the blocking `<head>` script that applies the stored customization before first paint.
 * All contrast decisions are made here at build time with the same functions the picker uses, so
 * the script only looks values up. It re-derives the active theme from next-themes' own
 * `theme` key (its script runs later, in <body>) and validates every stored value.
 */
export function buildNoFlashScript(): string {
  const themeTable: Record<string, [number, string]> = {};
  for (const t of themes) {
    const ids = ACCENT_SWATCHES.filter((s) => isAccentAvailable(t.id, s.id)).map((s) => s.id);
    themeTable[t.id] = [t.isDark ? 1 : 0, ids.join(',')];
  }

  const accentTable: Record<'light' | 'dark', Record<string, string[]>> = { light: {}, dark: {} };
  for (const mode of ['light', 'dark'] as const) {
    for (const s of ACCENT_SWATCHES) {
      const vars = accentVars(s.id, mode === 'dark');
      if (vars) accentTable[mode][s.id] = ACCENT_VAR_NAMES.map((n) => vars[n]);
    }
  }

  const radiusTable = Object.fromEntries(RADIUS_OPTIONS.map((r) => [r.id, r.vars]));

  const data = JSON.stringify({
    k: CUSTOMIZATION_KEY,
    n: ACCENT_VAR_NAMES,
    t: themeTable,
    a: accentTable,
    r: radiusTable
  }).replace(/</g, '\\u003c');

  return `(function(){try{var d=${data},o=Object.prototype.hasOwnProperty,r=document.documentElement,t=localStorage.getItem('theme');if(!t||t==='system'||!o.call(d.t,t)){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var h=d.t[t];if(!h)return;r.classList.toggle('dark',h[0]===1);var c=JSON.parse(localStorage.getItem(d.k)||'null');if(!c||typeof c!=='object')return;var s=r.style,i,v;if(typeof c.accent==='string'&&(','+h[1]+',').indexOf(','+c.accent+',')>-1){v=d.a[h[0]?'dark':'light'][c.accent];if(v)for(i=0;i<v.length;i++)s.setProperty(d.n[i],v[i])}if(typeof c.radius==='string'&&o.call(d.r,c.radius)){v=d.r[c.radius];for(i in v)if(o.call(v,i))s.setProperty(i,v[i])}}catch(e){}})();`;
}
