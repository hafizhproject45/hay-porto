import { z } from 'zod';

export type FieldErrors = Record<string, string[]>;

export type ActionResult<T = null> =
  | { ok: true; message: string; data: T }
  | { ok: false; message: string; fieldErrors?: FieldErrors };

export function actionOk<T>(data: T, message: string): ActionResult<T> {
  return { ok: true, message, data };
}

export function actionFail(
  message: string,
  fieldErrors?: FieldErrors
): ActionResult<never> {
  return fieldErrors
    ? { ok: false, message, fieldErrors }
    : { ok: false, message };
}

export function actionFromZodError(
  error: z.ZodError,
  message = 'Data tidak valid.'
): ActionResult<never> {
  const { fieldErrors } = z.flattenError(error);
  const cleaned: FieldErrors = {};
  for (const [key, value] of Object.entries(fieldErrors)) {
    if (Array.isArray(value) && value.length > 0) cleaned[key] = value;
  }
  return actionFail(message, cleaned);
}
