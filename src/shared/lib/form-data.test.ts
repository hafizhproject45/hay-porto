import {
  formDataToObject,
  issuesToFieldErrors,
  joinLines,
  joinParagraphs,
  splitLines,
  splitParagraphs,
} from './form-data';

function formData(entries: [string, string][]) {
  const data = new FormData();
  for (const [key, value] of entries) data.append(key, value);
  return data;
}

describe('formDataToObject', () => {
  it('membangun objek bertingkat dari nama berpola titik', () => {
    const result = formDataToObject(
      formData([
        ['name', 'Hafizh'],
        ['role.id', 'Pengembang'],
        ['role.en', 'Developer'],
        ['entries.0.company', 'MBU'],
        ['entries.1.company', 'Vision'],
      ])
    );
    expect(result).toEqual({
      name: 'Hafizh',
      role: { id: 'Pengembang', en: 'Developer' },
      entries: [{ company: 'MBU' }, { company: 'Vision' }],
    });
  });

  it('memadatkan array bila ada indeks yang dilewati', () => {
    const result = formDataToObject(
      formData([
        ['entries.0.company', 'A'],
        ['entries.2.company', 'C'],
      ])
    );
    expect(result).toEqual({ entries: [{ company: 'A' }, { company: 'C' }] });
  });

  it('mengabaikan field internal React ($ACTION) dan file', () => {
    const data = formData([
      ['$ACTION_ID_abc', ''],
      ['email', 'a@b.id'],
    ]);
    data.append('file', new Blob(['x']));
    expect(formDataToObject(data)).toEqual({ email: 'a@b.id' });
  });

  it('menolak segmen berbahaya', () => {
    const result = formDataToObject(formData([['__proto__.polluted', 'x']]));
    expect(result).toEqual({});
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});

describe('issuesToFieldErrors', () => {
  it('menggabungkan path dengan titik', () => {
    expect(
      issuesToFieldErrors([
        { path: ['role', 'id'], message: 'required' },
        { path: ['entries', 0, 'company'], message: 'required' },
        { path: ['entries', 0, 'company'], message: 'other' },
        { path: [], message: 'form' },
      ])
    ).toEqual({
      'role.id': ['required'],
      'entries.0.company': ['required', 'other'],
      _form: ['form'],
    });
  });
});

describe('teks multi-baris', () => {
  it('splitLines membuang baris kosong dan spasi', () => {
    expect(splitLines(' satu \n\n dua\r\ntiga ')).toEqual([
      'satu',
      'dua',
      'tiga',
    ]);
    expect(joinLines(['a', 'b'])).toBe('a\nb');
  });

  it('splitParagraphs memisah dengan baris kosong', () => {
    expect(splitParagraphs('a\nmasih a\n\n\nb ')).toEqual(['a masih a', 'b']);
    expect(joinParagraphs(['a', 'b'])).toBe('a\n\nb');
  });

  it('nilai bukan string menjadi array kosong', () => {
    expect(splitLines(undefined)).toEqual([]);
    expect(splitParagraphs(3)).toEqual([]);
  });
});
