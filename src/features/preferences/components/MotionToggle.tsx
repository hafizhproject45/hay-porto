'use client';

import { useState, useTransition } from 'react';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { applyRootAttribute } from '@/shared/lib/preferences';
import { setMotion } from '../actions';
import type { Motion } from '@/shared/lib/preferences';

export type MotionToggleLabels = { pause: string; resume: string };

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
        'grid size-11 place-items-center rounded-sm border border-line text-muted transition-colors duration-150',
        'hover:text-ink active:bg-line',
        paused && 'text-ink'
      )}
    >
      {paused ? (
        <Play aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
      ) : (
        <Pause aria-hidden='true' className='size-[18px]' strokeWidth={1.75} />
      )}
    </button>
  );
}
