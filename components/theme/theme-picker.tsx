'use client';

import type { RefObject } from 'react';
import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet';
import { useMediaQuery } from '@/lib/use-media-query';
import ThemePanel from './theme-panel';

interface ThemePickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

/** Popover on desktop, bottom sheet on mobile. Loaded on demand by `ThemeTrigger`. */
export default function ThemePicker({
  open,
  onOpenChange,
  triggerRef
}: ThemePickerProps): React.JSX.Element {
  const desktop = useMediaQuery('(min-width: 768px)');

  const returnFocus = (event: Event): void => {
    event.preventDefault();
    triggerRef.current?.focus();
  };

  if (desktop) {
    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverAnchor virtualRef={triggerRef} />
        <PopoverContent
          id="theme-picker"
          aria-label="Theme"
          className="w-[22rem]"
          onCloseAutoFocus={returnFocus}
          onInteractOutside={(event) => {
            // The trigger toggles the popover itself; don't double-handle its click.
            const target = event.target;
            if (target instanceof Node && triggerRef.current?.contains(target)) {
              event.preventDefault();
            }
          }}
        >
          <h2 className="mb-4 text-base font-semibold leading-none tracking-tight">Theme</h2>
          <ThemePanel />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent id="theme-picker" onCloseAutoFocus={returnFocus}>
        <SheetHeader>
          <SheetTitle>Theme</SheetTitle>
          <SheetDescription>Pick a preset, mode, accent and corners.</SheetDescription>
        </SheetHeader>
        <ThemePanel />
      </SheetContent>
    </Sheet>
  );
}
