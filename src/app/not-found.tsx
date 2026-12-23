import { Suspense } from 'react';
import {
  AmbientGlow,
  CaseStudyFallback,
  HeaderFrame,
  SiteFooter,
} from '@/features/portfolio';
import { NotFoundView, SiteHeader } from '@/features/portfolio/server';

// URL yang tidak cocok route mana pun tidak melewati layout (site), jadi
// kerangka situs dirangkai ulang di sini.
export default function NotFound() {
  return (
    <div className='relative isolate flex min-h-dvh flex-col overflow-x-clip'>
      <AmbientGlow />
      <Suspense fallback={<HeaderFrame skipLabel='Langsung ke isi' />}>
        <SiteHeader />
      </Suspense>
      <main id='isi' className='flex-1'>
        <Suspense fallback={<CaseStudyFallback />}>
          <NotFoundView />
        </Suspense>
      </main>
      <SiteFooter name='Hafizh Athallah Yovanka' />
    </div>
  );
}
