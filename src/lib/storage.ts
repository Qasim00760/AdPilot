import type { z } from 'zod'

/*
 * Small, schema-checked localStorage helpers for drafts and UI state.
 * Never used for credentials or tokens.
 */

export function readStored<T>(key: string, schema: z.ZodType<T>): T | undefined {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return undefined
    const parsed = schema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : undefined
  } catch {
    return undefined
  }
}

export function writeStored(key: string, value: unknown): void {
  try {
    // NaN (empty number inputs) would serialise as null; drop it instead.
    localStorage.setItem(
      key,
      JSON.stringify(value, (_key, v: unknown) => (Number.isNaN(v) ? undefined : v)),
    )
  } catch {
    // Storage full or blocked: the draft just won't survive a refresh.
  }
}

export function removeStored(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Nothing to remove.
  }
}
