import { delay, HttpResponse } from 'msw'
import type { z } from 'zod'
import { env } from '@/lib/env'
import type { ValidationErrorBody } from '@/types/ad-api'

export function randomBetween(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min))
}

/** Simulated network/processing latency. */
export function simulateLatency(minMs: number, maxMs: number) {
  return delay(randomBetween(minMs, maxMs))
}

/** Occasionally returns a 500 (rate set by VITE_MOCK_ERROR_RATE). */
export function maybeServerError(): Response | null {
  if (Math.random() >= env.mockErrorRate) return null
  return HttpResponse.json(
    { message: 'Simulated server error (mock mode). Please try again.' },
    { status: 500 },
  )
}

export function validationError(errors: ValidationErrorBody['errors']): Response {
  const body: ValidationErrorBody = { status: 'validation_error', errors }
  return HttpResponse.json(body, { status: 400 })
}

/** Parses a JSON body against a contract schema, returning the n8n-style 400 on failure. */
export async function parseBody<T>(
  request: Request,
  schema: z.ZodType<T>,
): Promise<{ data: T } | { error: Response }> {
  const json: unknown = await request.json().catch(() => null)
  const parsed = schema.safeParse(json)
  if (parsed.success) return { data: parsed.data }
  return {
    error: validationError(
      parsed.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    ),
  }
}

/** A Meta-style numeric ID string (18 digits). */
export function fakeMetaId(): string {
  let id = '1202'
  while (id.length < 18) id += String(randomBetween(0, 9))
  return id
}
