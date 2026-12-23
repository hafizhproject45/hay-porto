import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { en } from '@/shared/i18n/dictionaries/en';
import { id } from '@/shared/i18n/dictionaries/id';
import { portfolioSource } from './data';

const EM_DASH = '\u2014';

// Copy generik dan sisa prototipe yang tidak boleh sampai ke UI (antislop R-02, R-15, R-16, R-38).
const BANNED = [
  /learn more/i,
  /get started/i,
  /try now/i,
  /\bexplore\b/i,
  /\bdiscover\b/i,
  /lorem/i,
  /ipsum/i,
  /placeholder/i,
  /prototype|prototipe/i,
  /\bTBD\b/,
  /seamless|cutting[- ]edge|revolutionary|next[- ]generation|powerful|effortless/i,
  /\[REAL DATA\]/,
];

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (typeof value !== 'object' || value === null) return [];
  return Object.values(value).flatMap(strings);
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx|css)$/.test(name) && !/\.test\.tsx?$/.test(name)
      ? [path]
      : [];
  });
}

describe('audit copy', () => {
  const copy = [...strings(id), ...strings(en), ...strings(portfolioSource)];

  it.each(BANNED.map((pattern) => [pattern.source, pattern] as const))(
    'tidak ada copy yang cocok dengan %s',
    (_, pattern) => {
      expect(copy.filter((text) => pattern.test(text))).toEqual([]);
    }
  );

  it('tidak ada em dash di kode sumber maupun copy', () => {
    const offenders = sourceFiles(join(process.cwd(), 'src')).filter((file) =>
      readFileSync(file, 'utf8').includes(EM_DASH)
    );
    expect(offenders).toEqual([]);
    expect(copy.filter((text) => text.includes(EM_DASH))).toEqual([]);
  });
});
