import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const featureDeepImport = {
  group: ['@/features/*/*', '!@/features/*/server'],
  message:
    'Impor fitur lain hanya lewat @/features/<fitur> (client-safe) atau @/features/<fitur>/server (server-only). Di dalam fitur yang sama, pakai import relatif.',
};

const sharedToFeature = {
  group: ['@/features', '@/features/**'],
  message: 'src/shared tidak boleh mengimpor dari src/features.',
};

const uiToData = {
  group: [
    '@/shared/db',
    '@/shared/db/**',
    '@/shared/supabase',
    '@/shared/supabase/**',
    '@/generated/**',
    '@prisma/**',
    '@supabase/**',
  ],
  message:
    'src/shared/ui hanya komponen UI generik: tanpa Prisma, Supabase, atau query data.',
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'next-env.d.ts',
    'src/generated/**',
    'docs/**',
  ]),
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [featureDeepImport] }],
    },
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [sharedToFeature] }],
    },
  },
  {
    files: ['src/shared/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [sharedToFeature, uiToData] },
      ],
    },
  },
]);

export default eslintConfig;
