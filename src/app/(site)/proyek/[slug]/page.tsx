import { Suspense } from 'react';
import { CaseStudyFallback } from '@/features/portfolio';
import {
  CaseStudyView,
  caseStudyTitle,
  listProjectSlugs,
} from '@/features/portfolio/server';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const slugs = await listProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/proyek/[slug]'>): Promise<Metadata> {
  const title = await caseStudyTitle((await params).slug);
  return { title: title ? `${title} | Hafizh Athallah Yovanka` : undefined };
}

export default function CaseStudyPage({ params }: PageProps<'/proyek/[slug]'>) {
  // params dibaca di dalam <Suspense> agar App Shell bisa dipakai ulang
  // (instant navigation). Slug tak dikenal memanggil notFound() di dalamnya.
  return (
    <main id='isi'>
      <Suspense fallback={<CaseStudyFallback />}>
        <CaseStudyView slug={params.then((value) => value.slug)} />
      </Suspense>
    </main>
  );
}
