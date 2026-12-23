import { en } from './dictionaries/en';
import { id } from './dictionaries/id';
import { getDictionary } from './get-dictionary';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key)
  );
}

function leaves(value: unknown): unknown[] {
  if (typeof value !== 'object' || value === null) return [value];
  return Object.values(value).flatMap(leaves);
}

describe('kamus', () => {
  it('EN memiliki kunci yang sama persis dengan ID', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(id).sort());
  });

  it.each([
    ['id', id],
    ['en', en],
  ] as const)('kamus %s tidak memuat string kosong atau em dash', (_, dict) => {
    for (const leaf of leaves(dict)) {
      expect(typeof leaf).toBe('string');
      expect((leaf as string).trim()).not.toBe('');
      expect(leaf).not.toContain('\u2014');
    }
  });

  it('getDictionary memilih kamus sesuai locale', () => {
    expect(getDictionary('id')).toBe(id);
    expect(getDictionary('en')).toBe(en);
  });
});
