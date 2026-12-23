'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/shared/ui/Button';
import type { ReactNode } from 'react';

let sequence = 0;
function nextKey() {
  sequence += 1;
  return `entry-${sequence}`;
}

/** Daftar entri yang bisa ditambah dan dihapus; nama field memakai indeks posisi. */
export function EntryList<T>({
  initial,
  blank,
  labels,
  render,
}: {
  initial: T[];
  blank: () => T;
  labels: { add: string; remove: string; entry: string };
  render: (item: T, index: number) => ReactNode;
}) {
  const [items, setItems] = useState(() =>
    initial.map((item) => ({ key: nextKey(), item }))
  );

  return (
    <div className='flex flex-col gap-6'>
      {items.map(({ key, item }, index) => (
        <fieldset
          key={key}
          className='flex flex-col gap-6 rounded-lg border border-line bg-surface p-5 md:p-6'
        >
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <legend className='float-left text-label font-semibold text-ink'>
              {labels.entry} {index + 1}
            </legend>
            <Button
              variant='secondary'
              onClick={() =>
                setItems((current) =>
                  current.filter((entry) => entry.key !== key)
                )
              }
            >
              <Trash2
                aria-hidden='true'
                className='size-4'
                strokeWidth={1.75}
              />
              {labels.remove}
            </Button>
          </div>
          {render(item, index)}
        </fieldset>
      ))}
      <div>
        <Button
          variant='secondary'
          onClick={() =>
            setItems((current) => [
              ...current,
              { key: nextKey(), item: blank() },
            ])
          }
        >
          <Plus aria-hidden='true' className='size-4' strokeWidth={1.75} />
          {labels.add}
        </Button>
      </div>
    </div>
  );
}
