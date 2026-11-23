import { addDays, setHours, startOfHour } from 'date-fns'
import { z } from 'zod'
import { toDateTimeLocal } from '@/lib/format'
import { readStored, removeStored } from '@/lib/storage'
import {
  DEFAULT_AGE_MAX,
  DEFAULT_AGE_MIN,
  DEFAULT_COUNTRY,
  GenderSchema,
  GoalSchema,
  MediaTypeSchema,
  type AdBriefInput,
} from '@/types/brief'

/** Bumped from v2 when the country stopped being preselected. */
export const BRIEF_DRAFT_STORAGE_KEY = 'adpilot.briefDraft.v3'

const V2_DRAFT_STORAGE_KEY = 'adpilot.briefDraft.v2'

/** Default start: tomorrow at 10:00 AM (per the backend spec). */
function tomorrowAtTen(): string {
  return toDateTimeLocal(startOfHour(setHours(addDays(new Date(), 1), 10)))
}

/** Blank form with the spec's defaults. `goal` and `country` start unset so the user chooses deliberately. */
export function emptyBrief(): Partial<AdBriefInput> {
  return {
    businessName: '',
    product: '',
    tone: 'Persuasive, friendly, benefit-driven',
    country: '',
    ageMin: DEFAULT_AGE_MIN,
    ageMax: DEFAULT_AGE_MAX,
    gender: 'all',
    targetAudience: '',
    dailyBudget: '',
    startDate: tomorrowAtTen(),
    mediaType: 'image',
    mediaUrl: '',
    websiteUrl: '',
    whatsappNumber: '',
  }
}

/** Demo data matching the example in docs/BACKEND_SPEC.md. */
export function exampleBrief(): AdBriefInput {
  return {
    businessName: 'Devsil Tech',
    product: 'AuraFlow Noise-Cancelling Headphones',
    tone: 'Persuasive, premium, benefit-driven',
    goal: 'OUTCOME_TRAFFIC',
    country: DEFAULT_COUNTRY,
    ageMin: DEFAULT_AGE_MIN,
    ageMax: DEFAULT_AGE_MAX,
    gender: 'all',
    targetAudience: 'Remote workers, professionals, tech enthusiasts',
    dailyBudget: '500',
    startDate: tomorrowAtTen(),
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    websiteUrl: 'https://facebook.com/1247875251747424',
    whatsappNumber: '',
  }
}

/*
 * Drafts are saved on every change, so they are often incomplete. This schema
 * only checks types (not rules) to safely restore whatever the user had typed.
 */
export const BriefDraftSchema = z
  .object({
    businessName: z.string(),
    product: z.string(),
    tone: z.string(),
    goal: GoalSchema,
    country: z.string(),
    ageMin: z.number(),
    ageMax: z.number(),
    gender: GenderSchema,
    targetAudience: z.string(),
    dailyBudget: z.string(),
    startDate: z.string(),
    mediaType: MediaTypeSchema,
    mediaUrl: z.string(),
    websiteUrl: z.string(),
    whatsappNumber: z.string(),
  })
  .partial()

/** The saved draft. A v2 draft is kept except its country, which may never have been chosen. */
export function readBriefDraft(): z.infer<typeof BriefDraftSchema> | undefined {
  const draft = readStored(BRIEF_DRAFT_STORAGE_KEY, BriefDraftSchema)
  if (draft) return draft
  const old = readStored(V2_DRAFT_STORAGE_KEY, BriefDraftSchema)
  if (!old) return undefined
  const { country: _country, ...rest } = old
  return rest
}

export function removeBriefDraft(): void {
  removeStored(BRIEF_DRAFT_STORAGE_KEY)
  removeStored(V2_DRAFT_STORAGE_KEY)
}
