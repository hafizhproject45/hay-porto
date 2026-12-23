import { formDataToObject } from '@/shared/lib/form-data';
import {
  backgroundSchema,
  brandSchema,
  contactSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
} from './schemas';

function codes(result: {
  success: boolean;
  error?: { issues: { path: PropertyKey[]; message: string }[] };
}) {
  return Object.fromEntries(
    (result.error?.issues ?? []).map((issue) => [
      issue.path.join('.'),
      issue.message,
    ])
  );
}

function fd(entries: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.append(key, value);
  return formDataToObject(data);
}

describe('profileSchema', () => {
  it('memecah paragraf tentang dan mewajibkan dua bahasa', () => {
    const ok = profileSchema.safeParse(
      fd({
        name: 'Hafizh',
        'role.id': 'Pengembang',
        'role.en': 'Developer',
        'headline.id': 'Halo',
        'headline.en': 'Hello',
        'about.id': 'Satu\n\nDua',
        'about.en': 'One\n\nTwo',
        'summary.id': 'Ringkas',
        'summary.en': 'Short',
      })
    );
    expect(ok.success).toBe(true);
    expect(ok.data?.about.id).toEqual(['Satu', 'Dua']);

    const bad = profileSchema.safeParse(
      fd({
        name: ' ',
        'role.id': 'x',
        'role.en': '',
        'headline.id': 'a',
        'headline.en': 'b',
        'about.id': '\n\n',
        'about.en': 'b',
        'summary.id': 'a',
        'summary.en': 'b',
      })
    );
    expect(codes(bad)).toMatchObject({
      name: 'required',
      'role.en': 'required',
      'about.id': 'required',
    });
  });
});

describe('projectSchema', () => {
  const base = {
    slug: 'integrasi-erp-odoo',
    'title.id': 'Judul',
    'title.en': 'Title',
    year: '2026',
    stack: ' Go, PostgreSQL ,',
    'summary.id': 'Ringkas',
    'summary.en': 'Short',
    'problem.id': 'Masalah',
    'problem.en': 'Problem',
    'work.id': 'a\nb',
    'work.en': 'a\nb',
    'outcome.id': '',
    'outcome.en': '',
  };

  it('stack dipisah koma dan boleh kosong', () => {
    const ok = projectSchema.safeParse(fd(base));
    expect(ok.data?.stack).toEqual(['Go', 'PostgreSQL']);
    expect(ok.data?.year).toBe(2026);
    expect(
      projectSchema.safeParse(fd({ ...base, stack: '' })).data?.stack
    ).toEqual([]);
  });

  it('hasil opsional, tapi paragraf ID dan EN harus sepasang', () => {
    expect(projectSchema.safeParse(fd(base)).data?.outcome).toEqual({
      id: [],
      en: [],
    });
    const bad = projectSchema.safeParse(
      fd({ ...base, 'outcome.id': 'Data dicatat sekali' })
    );
    expect(codes(bad)).toEqual({ 'outcome.en': 'lines' });
  });

  it('slug dan tahun divalidasi', () => {
    const bad = projectSchema.safeParse(
      fd({ ...base, slug: 'Bukan Slug', year: '1999' })
    );
    expect(codes(bad)).toMatchObject({ slug: 'slug', year: 'year' });
  });
});

describe('experienceSchema', () => {
  it('akhir sebelum mulai ditolak, akhir kosong berarti berjalan', () => {
    const result = experienceSchema.safeParse(
      fd({
        'entries.0.company': 'MBU',
        'entries.0.role.id': 'Peran',
        'entries.0.role.en': 'Role',
        'entries.0.start': '2025-03',
        'entries.0.end': '',
        'entries.0.points.id': '',
        'entries.0.points.en': '',
        'entries.1.company': 'Vision',
        'entries.1.role.id': 'Peran',
        'entries.1.role.en': 'Role',
        'entries.1.start': '2024-07',
        'entries.1.end': '2024-05',
        'entries.1.points.id': '',
        'entries.1.points.en': '',
      })
    );
    expect(codes(result)).toEqual({ 'entries.1.end': 'range' });
  });

  it('format bulan wajib YYYY-MM', () => {
    const result = experienceSchema.safeParse({
      entries: [
        {
          company: 'A',
          role: { id: 'a', en: 'a' },
          start: 'Mar 2025',
          points: { id: '', en: '' },
        },
      ],
    });
    expect(codes(result)).toEqual({ 'entries.0.start': 'month' });
  });
});

describe('backgroundSchema', () => {
  it('periode pendidikan boleh kosong, jumlah kemampuan ID dan EN harus sama', () => {
    const result = backgroundSchema.safeParse({
      education: [
        {
          school: 'UTB',
          program: { id: 'Aktif', en: 'Enrolled' },
          start: '',
          end: '',
          points: { id: '', en: '' },
        },
      ],
      organizations: [],
      skills: { id: 'Kerja tim\nAnalitis', en: 'Teamwork' },
    });
    expect(codes(result)).toEqual({ 'skills.en': 'lines' });
  });
});

describe('contactSchema', () => {
  it('email, telepon, dan URL https divalidasi', () => {
    const result = contactSchema.safeParse({
      email: 'bukan-email',
      phone: 'abc',
      city: { id: 'Bandung', en: 'Bandung' },
      github: 'http://github.com/x',
      linkedin: 'https://www.linkedin.com/in/hafizh-ay/',
    });
    expect(codes(result)).toEqual({
      email: 'email',
      phone: 'phone',
      github: 'url',
    });
  });
});

describe('brandSchema', () => {
  const defaults = {
    primary: '#7B3FF2',
    primaryInk: '#6A2EE0',
    primarySoft: '#B497FF',
    glowViolet: '#7A44E0',
    glowVioletDeep: '#4B2A8F',
    glowBlue: '#3B82F6',
    glowBlueDeep: '#2559D9',
  };

  it('default lolos', () => {
    expect(brandSchema.safeParse(defaults).success).toBe(true);
  });

  it('kontras gagal membawa rasio aktual', () => {
    const result = brandSchema.safeParse({
      ...defaults,
      primary: '#B497FF',
      glowBlue: 'biru',
    });
    expect(codes(result)).toEqual({
      primary: 'contrast:2.38',
      glowBlue: 'hex',
    });
  });
});
