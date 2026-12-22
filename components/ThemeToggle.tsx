'use client';

import { useCallback, useEffect, useState } from 'react';
import { Icon } from './Icons';

type ThemePreference = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'cesar-theme';

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  } catch {
    // Storage can be unavailable in private or locked-down contexts.
  }
  return 'dark';
}

function applyPreference(preference: ThemePreference) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = preference === 'dark' || (preference === 'system' && prefersDark);
  const root = document.documentElement;
  root.dataset.theme = isDark ? 'dark' : 'light';
  root.dataset.themePreference = preference;
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>('dark');

  useEffect(() => {
    const sync = () => setPreference(readPreference());
    sync();
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = () => {
      if (readPreference() === 'system') applyPreference('system');
    };
    window.addEventListener('cesar-theme-change', sync);
    window.addEventListener('storage', sync);
    media.addEventListener('change', onMediaChange);
    return () => {
      window.removeEventListener('cesar-theme-change', sync);
      window.removeEventListener('storage', sync);
      media.removeEventListener('change', onMediaChange);
    };
  }, []);

  const choose = useCallback((next: ThemePreference) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Still apply for this page even if storage is unavailable.
    }
    applyPreference(next);
    setPreference(next);
    window.dispatchEvent(new Event('cesar-theme-change'));
  }, []);

  const options: { value: ThemePreference; label: string; icon: 'monitor' | 'sun' | 'moon' }[] = [
    { value: 'system', label: 'System theme', icon: 'monitor' },
    { value: 'light', label: 'Light theme', icon: 'sun' },
    { value: 'dark', label: 'Dark theme', icon: 'moon' },
  ];

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="theme-option"
          data-active={preference === option.value}
          aria-label={option.label}
          aria-pressed={preference === option.value}
          title={option.label}
          onClick={() => choose(option.value)}
        >
          <Icon name={option.icon} size={13} strokeWidth={1.7} />
        </button>
      ))}
    </div>
  );
}
