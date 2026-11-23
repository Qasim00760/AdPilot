import { z } from 'zod'
import { BRAND_LOGO_SRC } from './config'

const booleanString = z
  .enum(['true', 'false'])
  .default('true')
  .transform((value) => value === 'true')

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))

const EnvSchema = z.object({
  VITE_USE_MOCKS: booleanString,
  VITE_API_BASE_URL: z.url().default('https://n8n.srv1037863.hstgr.cloud/webhook'),
  /** `none`: plain requests (n8n webhooks today). `cookie`: send credentials for a future session cookie. */
  VITE_AUTH_MODE: z.enum(['none', 'cookie']).default('none'),
  VITE_REQUEST_TIMEOUT_MS: z.coerce.number().int().positive().default(120_000),
  VITE_MOCK_ERROR_RATE: z.coerce.number().min(0).max(1).default(0.05),
  VITE_META_PAGE_NAME: optionalText.default('Devsilpage'),
  VITE_META_PAGE_ID: optionalText.default('1247875251747424'),
  VITE_META_AD_ACCOUNT_ID: optionalText.default('act_2058342001485700'),
  /** Page profile picture: a /public path or https URL. */
  VITE_META_PAGE_PICTURE_URL: optionalText.default(BRAND_LOGO_SRC),
})

const parsed = EnvSchema.safeParse(import.meta.env)

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration. Check your .env file (see .env.example).\n${z.prettifyError(parsed.error)}`,
  )
}

export const env = {
  useMocks: parsed.data.VITE_USE_MOCKS,
  /** Base URL without a trailing slash. */
  apiBaseUrl: parsed.data.VITE_API_BASE_URL.replace(/\/+$/, ''),
  authMode: parsed.data.VITE_AUTH_MODE,
  requestTimeoutMs: parsed.data.VITE_REQUEST_TIMEOUT_MS,
  mockErrorRate: parsed.data.VITE_MOCK_ERROR_RATE,
  meta: {
    pageName: parsed.data.VITE_META_PAGE_NAME,
    pageId: parsed.data.VITE_META_PAGE_ID,
    adAccountId: parsed.data.VITE_META_AD_ACCOUNT_ID,
    pictureUrl: parsed.data.VITE_META_PAGE_PICTURE_URL,
  },
} as const
