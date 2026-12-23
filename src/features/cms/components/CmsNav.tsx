'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export type CmsNavItem = { href: string; label: string };

function isActive(pathname: string, href: string) {
  return href === '/cms' ? pathname === href : pathname.startsWith(href);
}

/**
 * Kerangka panel: satu sidebar yang tampil tetap mulai lg dan dibuka lewat
 * tombol menu di layar kecil. Isi sidebar dirender satu kali.
 */
export function CmsFrame({
  brand,
  items,
  labels,
  footer,
  children,
}: {
  brand: ReactNode;
  items: CmsNavItem[];
  labels: { nav: string; open: string; close: string; skip: string };
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className='min-h-dvh lg:grid lg:grid-cols-[272px_1fr] lg:grid-rows-[72px_1fr]'>
      <a
        href='#isi'
        className='sr-only rounded-sm bg-action px-4 py-3 text-label text-on-action focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50'
      >
        {labels.skip}
      </a>
      <header className='sticky top-0 z-40 flex h-[72px] items-center justify-between gap-4 border-b border-line bg-background px-6 lg:col-span-2 lg:px-8'>
        {brand}
        <button
          ref={buttonRef}
          type='button'
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? labels.close : labels.open}
          onClick={() => setOpen((value) => !value)}
          className='grid size-11 place-items-center rounded-sm border border-line text-ink transition-colors duration-150 hover:border-accent active:bg-line lg:hidden'
        >
          {open ? (
            <X aria-hidden='true' className='size-5' strokeWidth={1.75} />
          ) : (
            <Menu aria-hidden='true' className='size-5' strokeWidth={1.75} />
          )}
        </button>
      </header>

      <aside
        id={panelId}
        data-open={open ? '' : undefined}
        className='hidden flex-col gap-8 border-b border-line px-4 py-6 data-open:flex lg:sticky lg:top-[72px] lg:flex lg:h-[calc(100dvh-72px)] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:py-8'
      >
        <nav aria-label={labels.nav}>
          <ul className='flex flex-col gap-1'>
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex min-h-11 items-center rounded-sm px-3 text-label font-medium text-muted transition-colors duration-150 hover:bg-surface hover:text-ink',
                      active && 'bg-surface text-ink'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className='flex flex-col gap-4 border-t border-line px-3 pt-6 lg:mt-auto'>
          {footer}
        </div>
      </aside>

      <div className='min-w-0'>{children}</div>
    </div>
  );
}
