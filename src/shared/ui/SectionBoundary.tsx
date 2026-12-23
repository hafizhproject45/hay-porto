'use client';

import { catchError } from 'next/error';
import type { ErrorInfo } from 'next/error';

function SectionError(
  { message, retryLabel }: { message: string; retryLabel: string },
  { retry }: ErrorInfo
) {
  return (
    <div role='alert' className='flex flex-col items-start gap-4'>
      <p className='max-w-[60ch] text-body text-ink'>{message}</p>
      <button
        type='button'
        onClick={() => retry()}
        className='text-label font-medium text-accent underline decoration-1 underline-offset-[3px] hover:decoration-2'
      >
        {retryLabel}
      </button>
    </div>
  );
}

/** Error boundary per section: satu daftar yang gagal tidak menjatuhkan halaman. */
export const SectionBoundary = catchError(SectionError);
