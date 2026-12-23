'use client';

import { useState, useTransition } from 'react';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { applyRootAttribute } from '@/shared/lib/preferences';
import { setMotion } from '../actions';
import type { Motion } from '@/shared/lib/preferences';

export type MotionToggleLabels = {
  pause: string;
  resume: string;
  short: string;
};

export function MotionToggle({
  value,
  labels,
}: {
  value: Motion;
  labels: MotionToggleLabels;
}) {
  const [current, setCurrent] = useState<Motion>(value);
  const [, startTransition] = useTransition();
  const paused = current === 'paused';
  const label = paused ? labels.resume : labels.pause;

  function toggle() {
    const next: Motion = paused ? 'on' : 'paused';
    setCurrent(next);
    applyRootAttribute('data-motion', next);
    startTransition(() => setMotion(next));
  }

  return (
    <button
      type='button'
      aria-pressed={paused}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm border border-line px-3 text-muted transition-colors duration-150',
        'hover:border-accent hover:text-ink active:bg-line',
        paused && 'text-ink ring-1 ring-ink ring-inset'
      )}
    >
      {paused ? (
        <Play aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
      ) : (
        <Pause aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
      )}
      <span className='hidden text-label font-medium xl:inline'>
        {labels.short}
      </span>
    </button>
  );
}
