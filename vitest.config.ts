import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'text-summary'],
      include: ['src/shared/**/*.ts'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/**/*.d.ts',
        'src/shared/db/**',
        'src/shared/supabase/client.ts',
        'src/shared/supabase/server.ts',
      ],
      // Ratchet: naikkan saat tes bertambah. Jangan pernah diturunkan agar CI lolos.
      thresholds: { lines: 80, statements: 80, functions: 80, branches: 80 },
    },
  },
});
