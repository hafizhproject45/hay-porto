import { Suspense } from 'react';
import { HeroFallback } from '@/features/portfolio';
import { HomeView } from '@/features/portfolio/server';

export default function HomePage() {
  return (
    <main id='isi'>
      <Suspense fallback={<HeroFallback />}>
        <HomeView />
      </Suspense>
    </main>
  );
}
