import { Suspense } from 'react';
import { CmsGate } from '@/features/cms-auth/server';
import { CmsShell } from '@/features/cms/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CMS | Hafizh Athallah Yovanka',
  robots: { index: false, follow: false },
};

export default function PanelLayout({ children }: LayoutProps<'/cms'>) {
  return (
    <Suspense fallback={<div className='min-h-dvh' aria-busy='true' />}>
      <CmsGate>
        <CmsShell>{children}</CmsShell>
      </CmsGate>
    </Suspense>
  );
}
