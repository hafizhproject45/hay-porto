import { getPortfolio } from '@/features/portfolio/server';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { buildCvModel, cvFileName } from './model';
import type { Locale } from '@/shared/i18n/locale';

async function modelFor(locale: Locale) {
  const portfolio = await getPortfolio(locale);
  return buildCvModel(portfolio, getDictionary(locale).cv);
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (typeof value !== 'object' || value === null) return [];
  return Object.values(value).flatMap(strings);
}

describe('buildCvModel', () => {
  it('menyusun section dengan urutan ATS', async () => {
    const model = await modelFor('id');
    expect(model.sections.map((section) => section.id)).toEqual([
      'summary',
      'experience',
      'projects',
      'education',
      'organizations',
      'skills',
    ]);
  });

  it('heading mengikuti bahasa', async () => {
    const id = await modelFor('id');
    const en = await modelFor('en');
    expect(id.sections.map((s) => s.heading)).toEqual([
      'Ringkasan',
      'Pengalaman Kerja',
      'Proyek',
      'Pendidikan',
      'Organisasi',
      'Kemampuan',
    ]);
    expect(en.sections.map((s) => s.heading)).toEqual([
      'Summary',
      'Work Experience',
      'Projects',
      'Education',
      'Organizations',
      'Skills',
    ]);
  });

  it('kontak memuat email, HP, kota, dan URL profil sebagai teks', async () => {
    const model = await modelFor('en');
    expect(model.name).toBe('Hafizh Athallah Yovanka');
    expect(model.role).toBe('Full Stack Developer');
    expect(model.contact).toEqual([
      'hafizh.project45@gmail.com',
      '+62 851 7543 5207',
      'Bandung, West Java',
      'github.com/hafizhproject45',
      'linkedin.com/in/hafizh-ay',
    ]);
  });

  it('riwayat MBU tetap dua entri terpisah', async () => {
    const model = await modelFor('en');
    const experience = model.sections.find((s) => s.id === 'experience');
    const mbu = experience?.entries?.filter((entry) =>
      entry.subtitle?.startsWith('PT. Mitra Berlian Unggas')
    );
    expect(mbu?.map((entry) => [entry.title, entry.period])).toEqual([
      ['Full Stack Developer', 'Mar 2025 \u2013 Present'],
      ['Backend Developer', 'Aug 2025 \u2013 Present'],
    ]);
  });

  it('periode UTB yang belum diketahui tidak dicetak', async () => {
    const model = await modelFor('id');
    const education = model.sections.find((s) => s.id === 'education');
    const utb = education?.entries?.find(
      (entry) => entry.title === 'Universitas Teknologi Bandung'
    );
    expect(utb).toBeDefined();
    expect(utb).not.toHaveProperty('period');
    expect(strings(model).join(' ')).not.toMatch(/TBD/);
  });

  it('tidak ada field kosong yang tercetak', async () => {
    for (const locale of ['id', 'en'] as const) {
      const model = await modelFor(locale);
      for (const text of strings(model)) expect(text.trim()).not.toBe('');
      for (const section of model.sections) {
        const size =
          (section.entries?.length ?? 0) +
          (section.items?.length ?? 0) +
          (section.paragraphs?.length ?? 0);
        expect(size).toBeGreaterThan(0);
      }
    }
  });

  it('section tanpa isi dibuang', async () => {
    const portfolio = await getPortfolio('id');
    const model = buildCvModel(
      { ...portfolio, projects: [], skills: [] },
      getDictionary('id').cv
    );
    const ids = model.sections.map((s) => s.id);
    expect(ids).not.toContain('projects');
    expect(ids).not.toContain('skills');
  });
});

describe('cvFileName', () => {
  it('memakai nama pemilik dan locale', () => {
    expect(cvFileName('Hafizh Athallah Yovanka', 'en')).toBe(
      'Hafizh-Athallah-Yovanka-CV-en.pdf'
    );
  });
});
