import Link from 'next/link';
import type { ReactNode } from 'react';

export function HeaderFrame({
  skipLabel,
  children,
}: {
  skipLabel: string;
  children?: ReactNode;
}) {
  return (
    <header className='sticky top-0 z-40 bg-nav backdrop-blur-[12px]'>
      <a
        href='#isi'
        className='sr-only rounded-sm bg-action px-4 py-3 text-label text-on-action focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50'
      >
        {skipLabel}
      </a>
      <div className='relative page-container flex h-[72px] items-center justify-between gap-6'>
        <Link
          href='/'
          className='inline-flex min-h-11 items-center font-display text-[1.625rem] leading-none font-semibold tracking-[-0.02em] [font-variation-settings:"opsz"_48,"SOFT"_50]'
        >
          Hafizh
        </Link>
        {children}
      </div>
    </header>
  );
}
