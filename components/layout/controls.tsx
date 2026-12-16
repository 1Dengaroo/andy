'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '../ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { backgrounds } from '@/components/backgrounds/background-registry';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { cn } from '@/lib/utils';
import { SlidersHorizontal } from 'lucide-react';
import ThemeTrigger from '@/components/theme/theme-trigger';
import { useFont } from '@/lib/font/font-provider';

function useBackground() {
  const [backgroundId, setBackgroundId] = useState('none');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('background-id');
    if (stored !== null) {
      setBackgroundId(stored);
    }
  }, []);

  const setBackground = (id: string) => {
    setBackgroundId(id);
    localStorage.setItem('background-id', id);
    window.dispatchEvent(new CustomEvent('background-change', { detail: id }));
  };

  return { backgroundId, setBackground, mounted };
}

function SettingsDialog({
  contentVisible,
  onToggleContent
}: {
  contentVisible: boolean;
  onToggleContent: () => void;
}) {
  const { fontId, setFont, fonts, mounted: fontMounted } = useFont();
  const background = useBackground();
  return (
    <Dialog>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Settings">
                <SlidersHorizontal aria-hidden="true" />
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Settings</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Font, background and content visibility.</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <section>
            <h3 id="settings-font-label" className="mb-3 text-sm font-medium">
              Font
            </h3>
            <select
              aria-labelledby="settings-font-label"
              value={fontMounted ? fontId : ''}
              onChange={(e) => setFont(e.target.value)}
              className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm text-foreground transition-colors hover:border-ring/50 focus:border-ring"
              style={{
                fontFamily: fontMounted
                  ? `var(${fonts.find((f) => f.id === fontId)?.variable})`
                  : undefined
              }}
            >
              {fonts.map((f) => (
                <option key={f.id} value={f.id} style={{ fontFamily: `var(${f.variable})` }}>
                  {f.name}
                </option>
              ))}
            </select>
          </section>

          <section>
            <h3 id="settings-background-label" className="mb-3 text-sm font-medium">
              Background
            </h3>
            <select
              aria-labelledby="settings-background-label"
              value={background.mounted ? background.backgroundId : 'none'}
              onChange={(e) => background.setBackground(e.target.value)}
              className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm text-foreground transition-colors hover:border-ring/50 focus:border-ring"
            >
              {backgrounds.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Backgrounds look best on dark themes.
            </p>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h3 id="settings-hide-content-label" className="text-sm font-medium">
                Hide content
              </h3>
              <button
                onClick={onToggleContent}
                role="switch"
                aria-labelledby="settings-hide-content-label"
                aria-checked={!contentVisible}
                className={cn(
                  'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors',
                  !contentVisible ? 'bg-primary' : 'bg-input'
                )}
              >
                <span
                  className={cn(
                    'pointer-events-none inline-block size-4 rounded-full bg-background shadow-sm ring-0 transition-transform',
                    !contentVisible ? 'translate-x-4' : 'translate-x-0'
                  )}
                />
              </button>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Hide all cards to view the background.
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Controls({
  contentVisible,
  onToggleContent
}: {
  contentVisible: boolean;
  onToggleContent: () => void;
}) {
  return (
    <Card className="flex w-full items-center justify-between px-4 py-3">
      <div>
        <h1 className="heading-serif text-xl font-semibold tracking-tight">Andy Deng</h1>
        <p className="section-label">Full-Stack Software Engineer</p>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <ThemeTrigger />
        <SettingsDialog contentVisible={contentVisible} onToggleContent={onToggleContent} />
      </div>
    </Card>
  );
}
