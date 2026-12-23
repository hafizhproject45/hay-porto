import { portfolioSource } from './data';
import { getPortfolio, getProject, listProjectSlugs } from './queries';

function localizedLeaves(value: unknown): unknown[] {
  if (typeof value !== 'object' || value === null) return [];
  if ('id' in value && 'en' in value && Object.keys(value).length === 2) {
    return [value];
  }
  return Object.values(value).flatMap(localizedLeaves);
}

describe('data mock portofolio', () => {
  it('slug proyek dan id entri unik', () => {
    const slugs = portfolioSource.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    const ids = [
      ...portfolioSource.experience,
      ...portfolioSource.education,
      ...portfolioSource.organizations,
    ].map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('setiap teks dua bahasa terisi di id dan en dengan bentuk sama', () => {
    for (const leaf of localizedLeaves(portfolioSource)) {
      const { id, en } = leaf as { id: unknown; en: unknown };
      if (Array.isArray(id)) {
        expect(Array.isArray(en)).toBe(true);
        expect((en as unknown[]).length).toBe(id.length);
      } else {
        expect(String(id).trim()).not.toBe('');
        expect(String(en).trim()).not.toBe('');
      }
    }
  });

  it('riwayat MBU ditulis dua baris seperti di CV', async () => {
    const { experience } = await getPortfolio('id');
    const mbu = experience.filter(
      (e) => e.company === 'PT. Mitra Berlian Unggas'
    );
    expect(mbu.map((e) => [e.role, e.period])).toEqual([
      ['Pengembang Full Stack', 'Mar 2025 \u2013 Sekarang'],
      ['Pengembang Backend', 'Agu 2025 \u2013 Sekarang'],
    ]);
  });

  it('periode UTB yang belum diketahui tidak dicetak', async () => {
    const { education } = await getPortfolio('en');
    expect(education.find((e) => e.id === 'utb')?.period).toBeNull();
  });

  it('getPortfolio memilih bahasa', async () => {
    const en = await getPortfolio('en');
    expect(en.profile.headline).toMatch(/^I build/);
    expect(en.experience[2].period).toBe('May 2024 \u2013 Jul 2024');
  });

  it('getProject mengembalikan null untuk slug tak dikenal', async () => {
    expect(await listProjectSlugs()).toEqual([
      'integrasi-erp-odoo',
      'standar-backend-mbu',
    ]);
    expect((await getProject('standar-backend-mbu', 'en'))?.year).toBe(2025);
    expect(await getProject('tidak-ada', 'id')).toBeNull();
  });
});
