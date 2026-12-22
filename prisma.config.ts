import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Next.js membaca .env; Prisma CLI tidak. Muat file yang sama (yang pertama menang).
config({ path: ['.env.local', '.env'], quiet: true });

const directUrl = process.env.DIRECT_URL;

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Migrate wajib lewat koneksi langsung Supabase (port 5432), bukan pooler.
  // Tanpa DIRECT_URL (CI/Vercel build) cukup untuk `prisma generate`.
  ...(directUrl ? { datasource: { url: directUrl } } : {}),
});
