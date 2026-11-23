import { z } from 'zod'

/*
 * The ad brief as the user fills it in (form rules from docs/BACKEND_SPEC.md).
 * - `AdBriefInput`: raw form values (numeric text fields are strings).
 * - `AdBrief`: validated output (numbers parsed, strings trimmed, goal required).
 * src/api/ads.ts maps `AdBrief` to the n8n request bodies.
 */

/** Campaign goal, using the backend's values verbatim. */
export const GOALS = ['OUTCOME_TRAFFIC', 'OUTCOME_LEADS', 'OUTCOME_SALES', 'MESSAGES'] as const
export const GoalSchema = z.enum(GOALS, { error: 'Choose a campaign goal' })
export type Goal = z.infer<typeof GoalSchema>

/** Goals that send people to a landing page (MESSAGES opens a WhatsApp chat instead). */
export function goalUsesWebsite(goal: Goal | undefined): boolean {
  return goal !== 'MESSAGES'
}

export const GenderSchema = z.enum(['all', 'male', 'female'], { error: 'Choose a gender' })
export type Gender = z.infer<typeof GenderSchema>

export const MediaTypeSchema = z.enum(['image', 'video'], { error: 'Choose image or video' })
export type MediaType = z.infer<typeof MediaTypeSchema>

export const AGE_MIN = 18
export const AGE_MAX = 65
export const DEFAULT_AGE_MIN = 22
export const DEFAULT_AGE_MAX = 50
export const MIN_DAILY_BUDGET_PKR = 300
export const DEFAULT_COUNTRY = 'PK'

/** Field rules without time-dependent or cross-field checks. */
export const AdBriefBaseSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, 'Enter your business name')
    .max(100, 'Keep it under 100 characters'),
  product: z
    .string()
    .trim()
    .min(10, 'Describe your product or service in at least 10 characters')
    .max(1000, 'Keep it under 1000 characters'),
  /** Writing style for the AI copy. */
  tone: z.string().trim().min(3, 'Describe the tone, e.g. "Friendly, persuasive"').max(150),
  /** Unset until the user picks one; required by AdBriefSchema. */
  goal: GoalSchema.optional(),
  country: z.string().length(2, 'Choose a country'),
  ageMin: z.number().int().min(AGE_MIN).max(AGE_MAX),
  ageMax: z.number().int().min(AGE_MIN).max(AGE_MAX),
  gender: GenderSchema,
  targetAudience: z
    .string()
    .trim()
    .min(3, 'Describe who the ad is for')
    .max(300, 'Keep it under 300 characters'),
  dailyBudget: z
    .string()
    .trim()
    .min(1, 'Enter a daily budget')
    .pipe(
      z.coerce
        .number<string>({ error: 'Enter a valid amount' })
        .int('Use whole rupees, without decimals')
        .min(MIN_DAILY_BUDGET_PKR, `Minimum daily budget is PKR ${MIN_DAILY_BUDGET_PKR}`),
    ),
  /** `datetime-local` value, `YYYY-MM-DDTHH:mm`, in the user's timezone. */
  startDate: z.string().min(1, 'Choose a start date and time'),
  mediaType: MediaTypeSchema,
  mediaUrl: z.url({ protocol: /^https$/, error: 'Enter a media URL starting with https://' }),
  websiteUrl: z.string().trim(),
  whatsappNumber: z.string().trim(),
})

const WEBSITE_URL = z.url({ protocol: /^https?$/ })
const E164 = /^\+[1-9]\d{7,14}$/

/**
 * Full validation used by the form: required goal, age order, start date in the
 * future, and the destination that matches the goal. Narrows `goal` to required.
 */
export const AdBriefSchema = AdBriefBaseSchema.superRefine((brief, ctx) => {
  if (!brief.goal) {
    ctx.addIssue({ code: 'custom', path: ['goal'], message: 'Choose a campaign goal' })
  }

  if (brief.ageMin > brief.ageMax) {
    ctx.addIssue({
      code: 'custom',
      path: ['ageMin'],
      message: 'Minimum age must be below the maximum',
    })
  }

  const start = new Date(brief.startDate).getTime()
  if (Number.isNaN(start)) {
    ctx.addIssue({ code: 'custom', path: ['startDate'], message: 'Enter a valid date and time' })
  } else if (start <= Date.now()) {
    ctx.addIssue({
      code: 'custom',
      path: ['startDate'],
      message: 'Start date must be in the future',
    })
  }

  // The destination field only appears once a goal is chosen.
  if (!brief.goal) return
  if (goalUsesWebsite(brief.goal)) {
    if (!WEBSITE_URL.safeParse(brief.websiteUrl).success) {
      ctx.addIssue({
        code: 'custom',
        path: ['websiteUrl'],
        message: 'Enter a landing page URL starting with https://',
      })
    }
  } else if (!E164.test(brief.whatsappNumber)) {
    ctx.addIssue({
      code: 'custom',
      path: ['whatsappNumber'],
      message: 'Use international format, e.g. +923001234567',
    })
  }
}).transform(({ goal, ...brief }) => {
  // Unreachable when goal is missing: the refinement above has already failed.
  if (!goal) return z.NEVER
  return { ...brief, goal }
})

export type AdBriefInput = z.input<typeof AdBriefSchema>
export type AdBrief = z.output<typeof AdBriefSchema>
