import type { Metadata } from 'next';
import { cn } from '@/shared/lib/cn';
import { buildPreferenceScript } from '@/shared/lib/preferences';
import { fraunces, hanken, plexMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hafizh Athallah Yovanka',
  description: 'Portofolio Hafizh Athallah Yovanka.',
};

const preferenceScript = buildPreferenceScript();

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // Skrip preferensi mengubah lang/data-theme/data-motion sebelum hydrate.
    <html
      lang='id'
      data-theme='system'
      data-motion='on'
      suppressHydrationWarning
      className={cn(fraunces.variable, hanken.variable, plexMono.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body className='bg-background text-ink antialiased'>{children}</body>
    </html>
  );
}
