'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { Check, RotateCcw, Slash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupOption, RadioGroupSwatch } from '@/components/ui/radio-group';
import { ACCENT_SWATCHES } from '@/lib/theme/accents';
import { FOREGROUND_DARK, FOREGROUND_LIGHT } from '@/lib/theme/contrast';
import {
  RADIUS_OPTIONS,
  evaluateSwatch,
  isAccentAvailable,
  isDefaultCustomization,
  swatchColor
} from '@/lib/theme/customization';
import { getTheme, presets, themes } from '@/lib/theme/theme-registry';
import { useCustomization } from '@/lib/theme/use-customization';
import type { ThemeMode } from '@/lib/types';

const MODES: { id: ThemeMode; name: string }[] = [
  { id: 'light', name: 'Light' },
  { id: 'dark', name: 'Dark' }
];

const DEFAULT_VALUE = 'default';

function rgbCss({ r, g, b }: { r: number; g: number; b: number }): string {
  return `rgb(${r} ${g} ${b})`;
}

export default function ThemePanel(): React.JSX.Element {
  const ids = { preset: useId(), mode: useId(), accent: useId(), radius: useId() };
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { customization, update, reset } = useCustomization();
  const presetGroupRef = useRef<HTMLDivElement>(null);
  const focusAfterReset = useRef(false);
  const [announcement, setAnnouncement] = useState('');

  const effectiveId = theme === 'system' ? resolvedTheme : theme;
  const active = getTheme(effectiveId ?? '') ?? themes[1];
  const mode: ThemeMode = active.isDark ? 'dark' : 'light';
  const preset = getTheme(active.presetId) ?? active;

  // The Reset button disables itself once applied, so move focus to the checked preset instead.
  useEffect(() => {
    if (!focusAfterReset.current) return;
    focusAfterReset.current = false;
    presetGroupRef.current
      ?.querySelector<HTMLElement>('[role="radio"][data-state="checked"]')
      ?.focus();
  }, [preset.id, customization]);

  const selectPreset = (id: string): void => {
    const next = getTheme(id);
    if (!next) return;
    // Keep the current mode when the preset has a variant for it; otherwise take the preset as is.
    const variantId = next.variants[mode];
    const variant = variantId ? getTheme(variantId) : undefined;
    setTheme(variant && variant.presetId === next.id ? variant.id : next.id);
  };

  const selectMode = (next: string): void => {
    const target = MODES.find((m) => m.id === next);
    const id = target ? active.variants[target.id] : undefined;
    if (id) setTheme(id);
  };

  const storedAccent = customization.accent;
  const accentApplies = storedAccent !== null && isAccentAvailable(active.id, storedAccent);
  const accentValue = accentApplies ? storedAccent : DEFAULT_VALUE;
  const storedAccentName = ACCENT_SWATCHES.find((s) => s.id === storedAccent)?.name;
  const canReset = !isDefaultCustomization(customization) || theme !== 'system';

  return (
    <div className="flex flex-col gap-5">
      <section aria-labelledby={ids.preset}>
        <h3 id={ids.preset} className="mb-2 text-sm font-medium">
          Preset
        </h3>
        <RadioGroup
          ref={presetGroupRef}
          aria-labelledby={ids.preset}
          value={preset.id}
          onValueChange={selectPreset}
          className="grid-cols-3 gap-2"
        >
          {presets.map((t) => (
            <RadioGroupOption key={t.id} value={t.id}>
              <span aria-hidden="true" className="flex gap-1">
                {t.previewColors.map((color, i) => (
                  <span
                    key={i}
                    className="inline-block size-3.5 rounded-[1px] border border-border/50"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <span>{t.name}</span>
            </RadioGroupOption>
          ))}
        </RadioGroup>
      </section>

      <section aria-labelledby={ids.mode}>
        <h3 id={ids.mode} className="mb-2 text-sm font-medium">
          Mode
        </h3>
        <RadioGroup
          aria-labelledby={ids.mode}
          value={mode}
          onValueChange={selectMode}
          className="grid-cols-2 gap-2"
        >
          {MODES.map((m) => (
            <RadioGroupOption key={m.id} value={m.id} disabled={!active.variants[m.id]}>
              {m.name}
            </RadioGroupOption>
          ))}
        </RadioGroup>
        {Object.keys(active.variants).length < 2 && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {preset.name} only comes in {mode} mode.
          </p>
        )}
      </section>

      <section aria-labelledby={ids.accent}>
        <h3 id={ids.accent} className="mb-2 text-sm font-medium">
          Accent
        </h3>
        <RadioGroup
          aria-labelledby={ids.accent}
          value={accentValue}
          onValueChange={(v) => update({ accent: v === DEFAULT_VALUE ? null : v })}
          className="grid-cols-9 gap-1.5 p-1"
        >
          <RadioGroupSwatch
            value={DEFAULT_VALUE}
            aria-label="Accent: Preset default"
            style={{ backgroundColor: active.previewColors[1] }}
          >
            {accentValue === DEFAULT_VALUE && (
              <Check
                aria-hidden="true"
                className="size-4"
                style={{ color: active.previewColors[0] }}
              />
            )}
          </RadioGroupSwatch>
          {ACCENT_SWATCHES.map((s) => {
            const evaluation = evaluateSwatch(active.id, s.id);
            const available = evaluation?.eligible === true;
            const checked = accentValue === s.id;
            return (
              <RadioGroupSwatch
                key={s.id}
                value={s.id}
                disabled={!available}
                aria-label={
                  available
                    ? `Accent: ${s.name}`
                    : `Accent: ${s.name} (unavailable, low contrast on this theme)`
                }
                style={{ backgroundColor: swatchColor(s, active.isDark) }}
              >
                {available && checked && (
                  <Check
                    aria-hidden="true"
                    className="size-4"
                    style={{
                      color: rgbCss(
                        evaluation?.foreground === 'light' ? FOREGROUND_LIGHT : FOREGROUND_DARK
                      )
                    }}
                  />
                )}
                {!available && <Slash aria-hidden="true" className="size-4 text-foreground" />}
              </RadioGroupSwatch>
            );
          })}
        </RadioGroup>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {storedAccent !== null && !accentApplies
            ? `${storedAccentName ?? 'Your accent'} is unavailable on this theme (low contrast), so the preset accent is used.`
            : 'Crossed-out colors would be hard to read on this theme.'}
        </p>
      </section>

      <section aria-labelledby={ids.radius}>
        <h3 id={ids.radius} className="mb-2 text-sm font-medium">
          Corners
        </h3>
        <RadioGroup
          aria-labelledby={ids.radius}
          value={customization.radius ?? DEFAULT_VALUE}
          onValueChange={(v) => update({ radius: v === DEFAULT_VALUE ? null : v })}
          className="grid-cols-3 gap-2"
        >
          <RadioGroupOption value={DEFAULT_VALUE}>Preset</RadioGroupOption>
          {RADIUS_OPTIONS.map((r) => (
            <RadioGroupOption key={r.id} value={r.id}>
              {r.name}
            </RadioGroupOption>
          ))}
        </RadioGroup>
      </section>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!canReset}
        onClick={() => {
          focusAfterReset.current = true;
          reset();
          setTheme('system');
          setAnnouncement('Theme reset to default');
        }}
        className="self-start"
      >
        <RotateCcw aria-hidden="true" />
        Reset to default
      </Button>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
