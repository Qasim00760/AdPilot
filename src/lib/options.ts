import type { Gender, Goal, MediaType } from '@/types/brief'

/** Countries offered for targeting (ISO-2). Extend as needed. */
export const COUNTRIES = [
  { code: 'PK', name: 'Pakistan' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'QA', name: 'Qatar' },
  { code: 'OM', name: 'Oman' },
  { code: 'KW', name: 'Kuwait' },
  { code: 'BH', name: 'Bahrain' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
] as const

export function countryName(code: string): string {
  return COUNTRIES.find((country) => country.code === code)?.name ?? code
}

export const GENDER_OPTIONS: readonly { value: Gender; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'male', label: 'Men' },
  { value: 'female', label: 'Women' },
]

export function genderLabel(gender: Gender | undefined): string {
  return GENDER_OPTIONS.find((option) => option.value === gender)?.label ?? 'All'
}

export const MEDIA_TYPE_OPTIONS: readonly { value: MediaType; label: string }[] = [
  { value: 'image', label: 'Image' },
  { value: 'video', label: 'Video' },
]

export const GOAL_LABELS: Record<Goal, string> = {
  OUTCOME_TRAFFIC: 'Website visits',
  OUTCOME_LEADS: 'Leads',
  OUTCOME_SALES: 'Sales',
  MESSAGES: 'WhatsApp messages',
}

/** CTA the preview shows before the backend has suggested one. */
export const DEFAULT_CTA_BY_GOAL: Record<Goal, string> = {
  OUTCOME_TRAFFIC: 'LEARN_MORE',
  OUTCOME_LEADS: 'SIGN_UP',
  OUTCOME_SALES: 'SHOP_NOW',
  MESSAGES: 'WHATSAPP_MESSAGE',
}

const CTA_LABELS: Record<string, string> = {
  WHATSAPP_MESSAGE: 'Send message',
  MESSAGE_PAGE: 'Send message',
  LEARN_MORE: 'Learn more',
  SIGN_UP: 'Sign up',
  SHOP_NOW: 'Shop now',
  ORDER_NOW: 'Order now',
  BOOK_NOW: 'Book now',
  CONTACT_US: 'Contact us',
  GET_QUOTE: 'Get quote',
  GET_OFFER: 'Get offer',
  APPLY_NOW: 'Apply now',
  SUBSCRIBE: 'Subscribe',
  DOWNLOAD: 'Download',
}

/** `LEARN_MORE` → `Learn more`; unknown values are humanised. */
export function ctaLabel(callToAction: string): string {
  const known = CTA_LABELS[callToAction]
  if (known) return known
  const words = callToAction.toLowerCase().replace(/_/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}
