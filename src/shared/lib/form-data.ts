import type { FieldErrors } from './action-result';

const UNSAFE_SEGMENTS = new Set(['__proto__', 'prototype', 'constructor']);

type Tree = Record<string, unknown> | unknown[];

function compact(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.filter((item) => item !== undefined).map(compact);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, compact(child)])
    );
  }
  return value;
}

/**
 * Nama field berpola titik (`role.id`, `entries.0.company`) menjadi objek
 * bertingkat. Segmen angka menjadi indeks array.
 */
export function formDataToObject(data: FormData): Record<string, unknown> {
  const root: Record<string, unknown> = {};

  for (const [name, value] of data.entries()) {
    if (typeof value !== 'string' || name.startsWith('$ACTION')) continue;
    const segments = name.split('.');
    if (segments.some((segment) => UNSAFE_SEGMENTS.has(segment))) continue;

    let node: Tree = root;
    segments.forEach((segment, index) => {
      const last = index === segments.length - 1;
      const key = /^\d+$/.test(segment) ? Number(segment) : segment;
      const container = node as Record<string | number, unknown>;
      if (last) {
        container[key] = value;
        return;
      }
      if (container[key] === undefined) {
        container[key] = /^\d+$/.test(segments[index + 1]) ? [] : {};
      }
      node = container[key] as Tree;
    });
  }

  return compact(root) as Record<string, unknown>;
}

/** Issue Zod menjadi fieldErrors dengan path bertitik; issue tanpa path ke `_form`. */
export function issuesToFieldErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[]
): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const key = issue.path.length ? issue.path.map(String).join('.') : '_form';
    (errors[key] ??= []).push(issue.message);
  }
  return errors;
}

export function splitLines(value: unknown): string[] {
  if (typeof value !== 'string') return [];
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function splitParagraphs(value: unknown): string[] {
  if (typeof value !== 'string') return [];
  return value
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.replace(/\s*\r?\n\s*/g, ' ').trim())
    .filter(Boolean);
}

export function joinLines(lines: string[]): string {
  return lines.join('\n');
}

export function joinParagraphs(paragraphs: string[]): string {
  return paragraphs.join('\n\n');
}
