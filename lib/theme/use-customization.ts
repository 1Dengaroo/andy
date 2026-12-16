'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { ThemeCustomization } from '@/lib/types';
import {
  CUSTOMIZATION_EVENT,
  CUSTOMIZATION_KEY,
  parseCustomization,
  writeCustomization
} from './customization';

function subscribe(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent): void => {
    if (e.key === null || e.key === CUSTOMIZATION_KEY) onChange();
  };
  window.addEventListener(CUSTOMIZATION_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CUSTOMIZATION_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(CUSTOMIZATION_KEY) ?? '';
  } catch {
    return '';
  }
}

const getServerSnapshot = (): string => '';

export function useCustomization(): {
  customization: ThemeCustomization;
  update: (patch: Partial<ThemeCustomization>) => void;
  reset: () => void;
} {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const customization = useMemo(() => parseCustomization(raw || null), [raw]);
  const update = useCallback(
    (patch: Partial<ThemeCustomization>) =>
      writeCustomization({ ...parseCustomization(getSnapshot() || null), ...patch }),
    []
  );
  const reset = useCallback(() => writeCustomization({ accent: null, radius: null }), []);
  return { customization, update, reset };
}
