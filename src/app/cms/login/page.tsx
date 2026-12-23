import { Suspense } from 'react';
import { LoginView } from '@/features/cms-auth/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CMS | Hafizh Athallah Yovanka',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className='min-h-dvh' aria-busy='true' />}>
      <LoginView />
    </Suspense>
  );
}
