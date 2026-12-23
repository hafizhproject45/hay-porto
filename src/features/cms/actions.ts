'use server';

import { hasCmsSession } from '@/features/cms-auth/server';
import { getLocale } from '@/features/preferences/server';
import { getDictionary } from '@/shared/i18n/get-dictionary';
import { actionFail, actionOk } from '@/shared/lib/action-result';
import { formDataToObject, issuesToFieldErrors } from '@/shared/lib/form-data';
import { cmsSchemas } from './schemas';
import type { ActionResult } from '@/shared/lib/action-result';
import type { CmsSchemaName } from './schemas';

export type CmsActionState = ActionResult | null;

async function validateOnly(
  name: CmsSchemaName,
  formData: FormData
): Promise<ActionResult> {
  const t = getDictionary(await getLocale()).cms;
  // Action bisa dipanggil langsung lewat POST; cek sesi seperti API route.
  if (!(await hasCmsSession())) return actionFail(t.form.unauthorized);

  const parsed = cmsSchemas[name].safeParse(formDataToObject(formData));
  if (!parsed.success) {
    return actionFail(t.form.invalid, issuesToFieldErrors(parsed.error.issues));
  }
  // Mode slicing (D18): data lolos validasi tetapi belum disimpan ke mana pun.
  return actionOk(null, t.previewNotice);
}

export async function saveProfile(_state: CmsActionState, formData: FormData) {
  return validateOnly('profile', formData);
}

export async function saveProject(_state: CmsActionState, formData: FormData) {
  return validateOnly('project', formData);
}

export async function saveExperience(
  _state: CmsActionState,
  formData: FormData
) {
  return validateOnly('experience', formData);
}

export async function saveBackground(
  _state: CmsActionState,
  formData: FormData
) {
  return validateOnly('background', formData);
}

export async function saveContact(_state: CmsActionState, formData: FormData) {
  return validateOnly('contact', formData);
}

export async function saveBrandColors(
  _state: CmsActionState,
  formData: FormData
) {
  return validateOnly('brand', formData);
}
