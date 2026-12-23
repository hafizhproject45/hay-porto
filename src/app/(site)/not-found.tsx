import { Suspense } from 'react';
import { CaseStudyFallback } from '@/features/portfolio';
import { NotFoundView } from '@/features/portfolio/server';

export default function SiteNotFound() {
  return (
    <main id='isi'>
      <Suspense fallback={<CaseStudyFallback />}>
        <NotFoundView />
      </Suspense>
    </main>
  );
}
