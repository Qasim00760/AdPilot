export type ApiErrorCode =
  /** HTTP 400 `{ status: "validation_error", errors: [...] }`. */
  | 'VALIDATION_ERROR'
  /** Any other non-2xx response. */
  | 'HTTP_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  /** 2xx response whose body doesn't match the contract. */
  | 'CONTRACT_MISMATCH'

export class ApiError extends Error {
  readonly status: number
  readonly code: ApiErrorCode
  /** Field path (e.g. `dailyBudget`, `location.city`) to message. */
  readonly fieldErrors: Record<string, string>
  /** Messages that aren't tied to a field. */
  readonly messages: string[]

  constructor(init: {
    status: number
    code: ApiErrorCode
    message: string
    fieldErrors?: Record<string, string>
    messages?: string[]
  }) {
    super(init.message)
    this.name = 'ApiError'
    this.status = init.status
    this.code = init.code
    this.fieldErrors = init.fieldErrors ?? {}
    this.messages = init.messages ?? []
  }

  /** Worth retrying: network failures, timeouts, rate limits and 5xx responses. */
  get isTransient(): boolean {
    return (
      this.code === 'NETWORK_ERROR' ||
      this.code === 'TIMEOUT' ||
      this.status === 429 ||
      this.status >= 500
    )
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

/** A user-presentable message for any thrown value. */
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    switch (error.code) {
      case 'NETWORK_ERROR':
        return 'Could not reach the server. Check your connection and try again.'
      case 'TIMEOUT':
        return 'The server took too long to respond. Please try again.'
      case 'CONTRACT_MISMATCH':
        return 'The server sent an unexpected response. Please contact support.'
      case 'VALIDATION_ERROR':
        return 'Some details need fixing before we can continue.'
      case 'HTTP_ERROR':
        return error.message
    }
  }
  if (error instanceof Error) return error.message
  return 'Something went wrong.'
}
