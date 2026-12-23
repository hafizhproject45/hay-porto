import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Token ukuran teks dan spacing dari globals.css (DESIGN.md). Tanpa ini,
// `text-h3` dianggap warna teks dan menghapus `text-accent` saat digabung.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display',
        'h1',
        'h2',
        'h3',
        'body-lg',
        'body',
        'body-sm',
        'label',
        'meta',
        'wordmark',
      ],
      spacing: ['section', 'moment'],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
