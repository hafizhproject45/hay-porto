import { Suspense } from 'react';
import { notFound } from 'next/navigation';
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

export default async function CaseStudyPage({
  params,
}: PageProps<'/proyek/[slug]'>) {
  // Dicek sebelum streaming agar slug tak dikenal mendapat status 404, bukan 200.
  const { slug } = await params;
  if (!(await listProjectSlugs()).includes(slug)) notFound();

  return (
    <main id='isi'>
      <Suspense fallback={<CaseStudyFallback />}>
        <CaseStudyView slug={slug} />
      </Suspense>
    </main>
  );
}
