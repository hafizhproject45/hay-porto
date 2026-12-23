'use client';

import { useState, useTransition } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { applyRootAttribute } from '@/shared/lib/preferences';
import { setTheme } from '../actions';
import type { Theme } from '@/shared/lib/preferences';

export type ThemeToggleLabels = {
  group: string;
  system: string;
  light: string;
  dark: string;
};

const ORDER: Theme[] = ['system', 'light', 'dark'];
const ICONS = { system: Monitor, light: Sun, dark: Moon } as const;

/** Satu tombol yang berputar sistem, terang, gelap; ikon menunjukkan tema aktif. */
export function ThemeToggle({
  value,
  labels,
}: {
  value: Theme;
  labels: ThemeToggleLabels;
}) {
  const [current, setCurrent] = useState<Theme>(value);
  const [, startTransition] = useTransition();
  const Icon = ICONS[current];
  const label = `${labels.group}: ${labels[current]}`;

  function cycle() {
    const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
    setCurrent(next);
    applyRootAttribute('data-theme', next);
    startTransition(() => setTheme(next));
  }

  return (
    <button
      type='button'
      onClick={cycle}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm border border-line px-3 text-ink transition-colors duration-150',
        'hover:border-accent active:bg-line'
      )}
    >
      <Icon aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
      <span className='hidden text-label font-medium xl:inline'>
        {labels[current]}
      </span>
    </button>
  );
}
