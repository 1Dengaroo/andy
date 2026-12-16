'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';
import { themes } from './theme-registry';
import {
  CUSTOMIZATION_EVENT,
  CUSTOMIZATION_KEY,
  applyCustomization,
  readCustomization
} from './customization';

function DarkClassManager() {
  const { theme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    const effective = theme === 'system' ? resolvedTheme : theme;
    const def = themes.find((t) => t.id === effective);
    if (def?.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, resolvedTheme]);

  return null;
}

/** Keeps the inline accent/radius variables in sync with the active theme and stored choice. */
function CustomizationManager(): null {
  const { theme, resolvedTheme } = useTheme();
  const effective = theme === 'system' ? resolvedTheme : theme;

  React.useEffect(() => {
    if (!effective) return;
    const apply = (): void =>
      applyCustomization(document.documentElement, effective, readCustomization());
    const onStorage = (e: StorageEvent): void => {
      if (e.key === null || e.key === CUSTOMIZATION_KEY) apply();
    };
    apply();
    window.addEventListener(CUSTOMIZATION_EVENT, apply);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CUSTOMIZATION_EVENT, apply);
      window.removeEventListener('storage', onStorage);
    };
  }, [effective]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <DarkClassManager />
      <CustomizationManager />
      {children}
    </NextThemesProvider>
  );
}
