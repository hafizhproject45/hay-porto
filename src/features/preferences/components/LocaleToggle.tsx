'use client';

import { useState, useTransition } from 'react';
import { cn } from '@/shared/lib/cn';
import { applyRootAttribute } from '@/shared/lib/preferences';
import { setLocale } from '../actions';
import type { Locale } from '@/shared/i18n/locale';

export type LocaleToggleLabels = { group: string };

const OPTIONS = [
  { value: 'id', short: 'ID', name: 'Bahasa Indonesia' },
  { value: 'en', short: 'EN', name: 'English' },
] as const;

export function LocaleToggle({
  value,
  labels,
}: {
  value: Locale;
  labels: LocaleToggleLabels;
}) {
  const [current, setCurrent] = useState<Locale>(value);
  const [pending, startTransition] = useTransition();

  function choose(next: Locale) {
    if (next === current) return;
    setCurrent(next);
    applyRootAttribute('lang', next);
    startTransition(() => setLocale(next));
  }

  return (
    <div
      role='group'
      aria-label={labels.group}
      aria-busy={pending}
      className='flex rounded-sm border border-line p-0.5'
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type='button'
          lang={option.value}
          aria-pressed={current === option.value}
          aria-label={option.name}
          onClick={() => choose(option.value)}
          className={cn(
            'h-11 min-w-11 rounded-[8px] px-2 font-mono text-meta text-muted transition-colors duration-150',
            'hover:text-ink active:bg-line',
            current === option.value &&
              'bg-surface text-ink ring-1 ring-ink ring-inset'
          )}
        >
          {option.short}
        </button>
      ))}
    </div>
  );
}
