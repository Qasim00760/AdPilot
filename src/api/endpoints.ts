/**
 * Every backend endpoint the UI calls, in one place.
 *
 * Paths are relative to `VITE_API_BASE_URL` (the n8n `/webhook` base). To match
 * renamed n8n webhook paths, edit this file only; the API functions and the MSW
 * mocks both read from here.
 */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface Endpoint {
  readonly method: HttpMethod
  readonly path: string
}

export const endpoints = {
  ads: {
    generate: { method: 'POST', path: '/generate-ad' },
    publish: { method: 'POST', path: '/publish-ad' },
    activate: { method: 'POST', path: '/activate-campaignb' },
  },
} as const satisfies Record<string, Record<string, Endpoint>>
