import { z } from 'zod';
import { formatRatio, validateBrandColors } from '@/shared/lib/contrast';
import { splitLines, splitParagraphs } from '@/shared/lib/form-data';

/*
 * Pesan error berupa kode (lihat kamus `cms.errors`) supaya schema yang sama
 * dipakai client dan Server Action tanpa terikat bahasa.
 */
export type ErrorCode =
  | 'required'
  | 'email'
  | 'url'
  | 'hex'
  | 'year'
  | 'month'
  | 'range'
  | 'slug'
  | 'phone'
  | 'lines'
  | 'contrast';

const text = z.string('required').trim().min(1, 'required');
const localized = z.object({ id: text, en: text });

const lines = z.preprocess(splitLines, z.array(z.string()));
const requiredLines = z.preprocess(
  splitLines,
  z.array(z.string()).min(1, 'required')
);
const paragraphs = z.preprocess(splitParagraphs, z.array(z.string()));
const requiredParagraphs = z.preprocess(
  splitParagraphs,
  z.array(z.string()).min(1, 'required')
);

const month = z
  .string()
  .trim()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'month');
const optionalMonth = z
  .union([z.literal(''), month])
  .optional()
  .transform((value) => (value ? value : null));

function endAfterStart(
  entry: { start: string | null; end: string | null },
  ctx: z.RefinementCtx
) {
  if (entry.start && entry.end && entry.end < entry.start) {
    ctx.addIssue({ code: 'custom', path: ['end'], message: 'range' });
  }
}

export const profileSchema = z.object({
  name: text,
  role: localized,
  headline: localized,
  about: z.object({ id: requiredParagraphs, en: requiredParagraphs }),
  summary: localized,
});

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug'),
  title: localized,
  year: z.coerce.number().int('year').min(2000, 'year').max(2100, 'year'),
  stack: z.preprocess(
    (value) =>
      typeof value === 'string'
        ? value
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
        : [],
    z.array(z.string())
  ),
  summary: localized,
  problem: z.object({ id: requiredParagraphs, en: requiredParagraphs }),
  work: z.object({ id: requiredLines, en: requiredLines }),
  outcome: z
    .object({ id: paragraphs, en: paragraphs })
    .refine((outcome) => outcome.id.length === outcome.en.length, {
      path: ['en'],
      message: 'lines',
    }),
});

const experienceEntry = z
  .object({
    company: text,
    role: localized,
    start: month,
    end: optionalMonth,
    points: z.object({ id: lines, en: lines }),
  })
  .superRefine(endAfterStart);

export const experienceSchema = z.object({
  entries: z.array(experienceEntry).default([]),
});

const educationEntry = z
  .object({
    school: text,
    program: localized,
    start: optionalMonth,
    end: optionalMonth,
    points: z.object({ id: lines, en: lines }),
  })
  .superRefine(endAfterStart);

const organizationEntry = z
  .object({
    organization: localized,
    role: localized,
    start: month,
    end: optionalMonth,
    points: z.object({ id: lines, en: lines }),
  })
  .superRefine(endAfterStart);

export const backgroundSchema = z.object({
  education: z.array(educationEntry).default([]),
  organizations: z.array(organizationEntry).default([]),
  skills: z
    .object({ id: lines, en: lines })
    .refine((skills) => skills.id.length === skills.en.length, {
      path: ['en'],
      message: 'lines',
    }),
});

export const contactSchema = z.object({
  email: z.string().trim().pipe(z.email('email')),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9 ]{7,19}$/, 'phone'),
  city: localized,
  github: z
    .string()
    .trim()
    .regex(/^https:\/\/\S+$/, 'url'),
  linkedin: z
    .string()
    .trim()
    .regex(/^https:\/\/\S+$/, 'url'),
});

const hex = z
  .string()
  .trim()
  .regex(/^#[0-9a-f]{6}$/i, 'hex');

export const brandSchema = z
  .object({
    primary: hex,
    primaryInk: hex,
    primarySoft: hex,
    glowViolet: hex,
    glowVioletDeep: hex,
    glowBlue: hex,
    glowBlueDeep: hex,
  })
  .superRefine((colors, ctx) => {
    const { errors } = validateBrandColors(colors);
    for (const [key, error] of Object.entries(errors)) {
      if (error?.kind === 'contrast') {
        ctx.addIssue({
          code: 'custom',
          path: [key],
          message: `contrast:${formatRatio(error.ratio)}`,
        });
      }
    }
  });

export type ProfileInput = z.infer<typeof profileSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type BackgroundInput = z.infer<typeof backgroundSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type BrandInput = z.infer<typeof brandSchema>;

export const cmsSchemas = {
  profile: profileSchema,
  project: projectSchema,
  experience: experienceSchema,
  background: backgroundSchema,
  contact: contactSchema,
  brand: brandSchema,
} as const;

export type CmsSchemaName = keyof typeof cmsSchemas;
