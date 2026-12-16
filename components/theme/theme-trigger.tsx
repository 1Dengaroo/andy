'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ACCENT_SWATCHES } from '@/lib/theme/accents';
import { isAccentAvailable, swatchColor } from '@/lib/theme/customization';
import { getTheme, themes } from '@/lib/theme/theme-registry';
import { useCustomization } from '@/lib/theme/use-customization';
import { cn } from '@/lib/utils';

const loadPicker = (): Promise<typeof import('./theme-picker')> => import('./theme-picker');

// The picker (popover/sheet, radio groups, contrast UI) stays out of the initial bundle.
const ThemePicker = dynamic(loadPicker, { ssr: false });

/** Eager, tiny trigger. Preloads the picker on hover/focus and mounts it on first open. */
export default function ThemeTrigger(): React.JSX.Element {
  const { theme, resolvedTheme } = useTheme();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [requested, setRequested] = useState(false);
  const [open, setOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  // Set when the picker closes so the programmatic focus return doesn't pop the tooltip.
  const suppressTip = useRef(false);
  const { customization } = useCustomization();

  useEffect(() => {
    setMounted(true);
  }, []);

  const effectiveId = theme === 'system' ? resolvedTheme : theme;
  const activeTheme = mounted ? (getTheme(effectiveId ?? '') ?? themes[0]) : themes[0];

  const accent = mounted ? ACCENT_SWATCHES.find((a) => a.id === customization.accent) : undefined;
  const accentColor =
    accent && isAccentAvailable(activeTheme.id, accent.id)
      ? swatchColor(accent, activeTheme.isDark)
      : undefined;

  const changeOpen = (next: boolean): void => {
    setTipOpen(false);
    if (!next) suppressTip.current = true;
    setOpen(next);
  };

  return (
    <>
      <TooltipProvider>
        <Tooltip
          open={tipOpen && !open}
          onOpenChange={(next) => {
            if (next && (open || suppressTip.current)) return;
            setTipOpen(next);
          }}
        >
          <TooltipTrigger asChild>
            <Button
              ref={triggerRef}
              variant="ghost"
              size="icon"
              className="group relative flex items-center gap-1 rounded-sm p-1.5 transition-all duration-300"
              aria-label="Theme"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={open ? 'theme-picker' : undefined}
              onPointerEnter={() => {
                suppressTip.current = false;
                void loadPicker();
              }}
              onBlur={() => {
                suppressTip.current = false;
              }}
              onFocus={() => void loadPicker()}
              onClick={() => {
                setRequested(true);
                changeOpen(!open);
              }}
            >
              {activeTheme.previewColors.map((color, i) => (
                <span
                  key={i}
                  className={cn(
                    'inline-block rounded-[1px] transition-all duration-300',
                    'group-hover:shadow-[0_0_6px_currentColor]',
                    i === 0 ? 'size-2.5' : i === 1 ? 'size-3' : 'size-2.5'
                  )}
                  style={{
                    backgroundColor: i === 1 && accentColor ? accentColor : color,
                    boxShadow: `0 0 0 1px oklch(var(--border-subtle))`
                  }}
                />
              ))}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Theme</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      {requested && <ThemePicker open={open} onOpenChange={changeOpen} triggerRef={triggerRef} />}
    </>
  );
}
