import { en } from './dictionaries/en';
import { id } from './dictionaries/id';
import type { Dictionary } from './dictionaries/id';
import type { Locale } from './locale';

const dictionaries: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
