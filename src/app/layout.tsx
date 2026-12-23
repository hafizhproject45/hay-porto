import type { Metadata } from 'next';
import { cn } from '@/shared/lib/cn';
import { fraunces, hanken, plexMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hafizh Athallah Yovanka',
  description: 'Portofolio Hafizh Athallah Yovanka.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='id'
      data-theme='system'
      data-motion='on'
      className={cn(fraunces.variable, hanken.variable, plexMono.variable)}
    >
      <body className='bg-background text-ink antialiased'>{children}</body>
    </html>
  );
}
