'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { cn } from '@/shared/lib/cn';
import {
  BRAND_COLOR_KEYS,
  DEFAULT_BRAND_COLORS,
  LOCKED_NEUTRALS,
  formatRatio,
  isHexColor,
  validateBrandColors,
} from '@/shared/lib/contrast';
import { saveBrandColors } from '../actions';
import { brandSchema } from '../schemas';
import { FormSection } from './CmsFields';
import { CmsForm, useFieldError } from './CmsForm';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { BrandColorKey, BrandColors } from '@/shared/lib/contrast';

function ColorField({
  name,
  label,
  value,
  hint,
  onChange,
}: {
  name: BrandColorKey;
  label: string;
  value: string;
  hint: string;
  onChange: (value: string) => void;
}) {
  const error = useFieldError(name);
  const id = `brand-${name}`;
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor={id} className='text-label font-medium text-ink'>
        {label}
      </label>
      <div className='flex items-center gap-3'>
        <span
          aria-hidden='true'
          className='size-12 shrink-0 rounded-sm border border-line'
          style={{ backgroundColor: isHexColor(value) ? value : 'transparent' }}
        />
        <input
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          autoComplete='off'
          aria-invalid={error ? true : undefined}
          aria-describedby={cn(`${id}-hint`, error && `${id}-error`)}
          className='h-12 w-full rounded-sm border border-muted/70 bg-surface px-4 font-mono text-body text-ink uppercase transition-colors duration-150 hover:border-ink focus-visible:border-accent aria-invalid:border-danger'
        />
      </div>
      <p id={`${id}-hint`} className='text-body-sm text-muted'>
        {hint}
      </p>
      {error ? (
        <p id={`${id}-error`} className='text-body-sm text-danger'>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BrandColorForm({ t }: { t: Dictionary['cms'] }) {
  const [colors, setColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  const { checks } = validateBrandColors(colors);
  const b = t.brand;
  const labels: Record<BrandColorKey, string> = {
    primary: b.primary,
    primaryInk: b.primaryInk,
    primarySoft: b.primarySoft,
    glowViolet: b.glowViolet,
    glowVioletDeep: b.glowVioletDeep,
    glowBlue: b.glowBlue,
    glowBlueDeep: b.glowBlueDeep,
  };
  const checkLabels = {
    primary: b.checkPrimary,
    primaryInk: b.checkInk,
    primarySoft: b.checkSoft,
  };
  const safe = (key: BrandColorKey) =>
    isHexColor(colors[key]) ? colors[key] : DEFAULT_BRAND_COLORS[key];

  return (
    <CmsForm action={saveBrandColors} schema={brandSchema} text={t}>
      <div className='grid gap-6 md:grid-cols-2'>
        {BRAND_COLOR_KEYS.map((key) => (
          <ColorField
            key={key}
            name={key}
            label={labels[key]}
            value={colors[key]}
            hint={b.defaultHint.replace('{hex}', DEFAULT_BRAND_COLORS[key])}
            onChange={(value) =>
              setColors((current) => ({ ...current, [key]: value }))
            }
          />
        ))}
      </div>
      <div className='-mt-4 flex flex-wrap items-center justify-between gap-4'>
        <p className='max-w-[60ch] text-body-sm text-muted'>{b.glows}</p>
        <Button
          variant='secondary'
          onClick={() => setColors(DEFAULT_BRAND_COLORS)}
        >
          {b.reset}
        </Button>
      </div>

      <FormSection title={b.checks}>
        <ul aria-live='polite' className='flex flex-col'>
          {checks.map((check) => (
            <li
              key={check.key}
              className='flex flex-wrap items-center justify-between gap-3 border-t border-line py-3 last:border-b'
            >
              <span className='text-body text-ink'>
                {checkLabels[check.key]}
              </span>
              <span
                className={cn(
                  'font-mono text-meta',
                  check.pass ? 'text-ink' : 'text-danger'
                )}
              >
                {formatRatio(check.ratio)}:1, {check.pass ? b.pass : b.fail}
              </span>
            </li>
          ))}
        </ul>
      </FormSection>

      <FormSection title={b.preview}>
        <div className='grid gap-4 md:grid-cols-2'>
          {/* Nilai pratinjau datang dari input pengguna, jadi lewat style inline. */}
          <div
            className='flex flex-col gap-4 rounded-lg border border-line p-6'
            style={{
              backgroundColor: LOCKED_NEUTRALS.background,
              color: LOCKED_NEUTRALS.ink,
            }}
          >
            <p className='text-label font-semibold'>{b.light}</p>
            <span
              className='inline-flex h-12 w-fit items-center rounded-sm px-[22px] text-label font-medium'
              style={{
                backgroundColor: safe('primary'),
                color: LOCKED_NEUTRALS.onPrimary,
              }}
            >
              {b.sampleButton}
            </span>
            <span
              className='underline decoration-1 underline-offset-[3px]'
              style={{ color: safe('primaryInk') }}
            >
              {b.sampleLink}
            </span>
          </div>
          <div
            className='flex flex-col gap-4 rounded-lg border p-6'
            style={{
              backgroundColor: LOCKED_NEUTRALS.backgroundDark,
              borderColor: LOCKED_NEUTRALS.lineDark,
              color: LOCKED_NEUTRALS.inkDark,
            }}
          >
            <p className='text-label font-semibold'>{b.dark}</p>
            <span
              className='inline-flex h-12 w-fit items-center rounded-sm px-[22px] text-label font-medium'
              style={{
                backgroundColor: safe('primarySoft'),
                color: LOCKED_NEUTRALS.backgroundDark,
              }}
            >
              {b.sampleButton}
            </span>
            <span
              className='underline decoration-1 underline-offset-[3px]'
              style={{ color: safe('primarySoft') }}
            >
              {b.sampleLink}
            </span>
          </div>
        </div>
      </FormSection>
    </CmsForm>
  );
}
