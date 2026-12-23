'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import type { ReactNode } from 'react';

export type NavLink = { href: string; label: string };

/**
 * Di layar kecil isi nav dibuka lewat tombol menu; mulai lg, panel yang sama
 * tampil sebaris sehingga toggle preferensi hanya dirender satu kali.
 */
export function MobileMenu({
  links,
  labels,
  children,
}: {
  links: NavLink[];
  labels: { nav: string; open: string; close: string };
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const onHome = usePathname() === '/';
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
    <>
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
      <div
        id={panelId}
        data-open={open ? '' : undefined}
        className={cn(
          'absolute inset-x-0 top-full hidden flex-col gap-6 border-b border-line bg-background px-6 pt-2 pb-6 data-open:flex',
          'lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0'
        )}
      >
        <nav aria-label={labels.nav}>
          <ul className='flex flex-col lg:flex-row lg:gap-7'>
            {links.map((link) => {
              const className =
                'flex min-h-11 items-center text-label font-medium text-muted transition-colors duration-150 hover:text-ink';
              const close = () => setOpen(false);
              // Di beranda pakai anchor biasa (next/link tidak menggulir ke hash
              // di halaman yang sama); dari halaman lain pakai Link agar gulir
              // terjadi setelah konten yang di-stream tiba.
              return (
                <li key={link.href}>
                  {onHome ? (
                    <a
                      href={link.href.replace(/^\//, '')}
                      onClick={close}
                      className={className}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={close}
                      className={className}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        {children}
      </div>
    </>
  );
}
