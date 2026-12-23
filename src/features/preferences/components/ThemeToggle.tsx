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

const OPTIONS = [
  { value: 'system', Icon: Monitor },
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
] as const;

export function ThemeToggle({
  value,
  labels,
}: {
  value: Theme;
  labels: ThemeToggleLabels;
}) {
  const [current, setCurrent] = useState<Theme>(value);
  const [, startTransition] = useTransition();

  function choose(next: Theme) {
    setCurrent(next);
    applyRootAttribute('data-theme', next);
    startTransition(() => setTheme(next));
  }

  return (
    <div
      role='group'
      aria-label={labels.group}
      className='flex rounded-sm border border-line p-0.5'
    >
      {OPTIONS.map(({ value: option, Icon }) => (
        <button
          key={option}
          type='button'
          aria-pressed={current === option}
          aria-label={labels[option]}
          title={labels[option]}
          onClick={() => choose(option)}
          className={cn(
            'grid size-11 place-items-center rounded-[8px] text-muted transition-colors duration-150',
            'hover:text-ink active:bg-line',
            current === option && 'bg-surface text-ink'
          )}
        >
          <Icon aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}
