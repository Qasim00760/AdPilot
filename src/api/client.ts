import { z } from 'zod'
import { env } from '@/lib/env'
import { ValidationErrorBodySchema } from '@/types/ad-api'
import type { Endpoint } from './endpoints'
import { ApiError } from './errors'

/**
 * The only module that talks HTTP. Resource modules in src/api/ call `apiRequest`;
 * components never do.
 *
 * Auth (VITE_AUTH_MODE): `none` today (public n8n webhooks). `cookie` sends
 * `credentials: "include"` for a future httpOnly session cookie. Facebook tokens
 * never touch the browser; the backend holds them.
 */

export interface RequestOptions<T> {
  endpoint: Endpoint
  /** JSON body. */
  body?: unknown
  /** Validates (and may transform) the response body. */
  schema: z.ZodType<T>
}

/** Absolute URL for an API path (also used by the mock handlers). */
export function apiUrl(path: string): string {
  return `${env.apiBaseUrl}${path}`
}

export async function apiRequest<T>({ endpoint, body, schema }: RequestOptions<T>): Promise<T> {
  let response: Response
  try {
    response = await fetch(apiUrl(endpoint.path), {
      method: endpoint.method,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      credentials: env.authMode === 'cookie' ? 'include' : 'omit',
      signal: AbortSignal.timeout(env.requestTimeoutMs),
    })
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'TimeoutError') {
      throw new ApiError({ status: 0, code: 'TIMEOUT', message: 'Request timed out' })
    }
    throw new ApiError({ status: 0, code: 'NETWORK_ERROR', message: 'Network request failed' })
  }

  const payload = await readBody(response)
  if (!response.ok) throw toApiError(response.status, payload)

  const parsed = schema.safeParse(payload)
  if (!parsed.success) {
    if (import.meta.env.DEV) {
      console.error(`[api] ${endpoint.method} ${endpoint.path} contract mismatch`, {
        issues: parsed.error.issues,
        payload,
      })
    }
    throw new ApiError({
      status: response.status,
      code: 'CONTRACT_MISMATCH',
      message: `Unexpected response from ${endpoint.path}`,
    })
  }
  return parsed.data
}

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) return undefined
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

const MessageBodySchema = z.looseObject({ message: z.string() })

function toApiError(status: number, payload: unknown): ApiError {
  const validation = ValidationErrorBodySchema.safeParse(payload)
  if (validation.success) {
    const fieldErrors: Record<string, string> = {}
    const messages: string[] = []
    for (const item of validation.data.errors) {
      if (typeof item === 'string') {
        messages.push(item)
        continue
      }
      const field = item.field ?? item.path
      if (field) fieldErrors[field] = item.message
      else messages.push(item.message)
    }
    return new ApiError({
      status,
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      fieldErrors,
      messages,
    })
  }

  const withMessage = MessageBodySchema.safeParse(payload)
  return new ApiError({
    status,
    code: 'HTTP_ERROR',
    message: withMessage.success
      ? withMessage.data.message
      : `The server returned an error (HTTP ${status}).`,
  })
}
