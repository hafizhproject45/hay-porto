import { requireCmsSession } from '../queries';
import type { ReactNode } from 'react';

/** Guard kedua setelah proxy: dibaca di server, di dalam <Suspense>. */
export async function CmsGate({ children }: { children: ReactNode }) {
  await requireCmsSession();
  return children;
}
