import { Suspense } from 'react';
import { ProjectEditView } from '@/features/cms/server';

export default function ProjectEditPage({
  params,
}: PageProps<'/cms/proyek/[slug]'>) {
  // params dibaca di dalam <Suspense> agar navigasi tetap instan (Cache Components).
  return (
    <Suspense fallback={<div className='min-h-[60vh]' aria-busy='true' />}>
      <ProjectEditView slug={params.then((value) => value.slug)} />
    </Suspense>
  );
}
