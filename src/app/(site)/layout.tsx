import { Suspense } from 'react';
import { AmbientGlow, HeaderFrame, SiteFooter } from '@/features/portfolio';
import { SiteHeader } from '@/features/portfolio/server';

export default function SiteLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className='relative isolate flex min-h-dvh flex-col overflow-x-clip'>
      <AmbientGlow />
      <Suspense fallback={<HeaderFrame skipLabel='Langsung ke isi' />}>
        <SiteHeader />
      </Suspense>
      <div className='flex-1'>{children}</div>
      <SiteFooter name='Hafizh Athallah Yovanka' />
    </div>
  );
}
