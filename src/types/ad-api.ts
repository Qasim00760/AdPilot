import { z } from 'zod'
import {
  AGE_MAX,
  AGE_MIN,
  GenderSchema,
  GoalSchema,
  MediaTypeSchema,
  MIN_DAILY_BUDGET_PKR,
} from './brief'

/*
 * Wire format of the n8n webhooks, matching docs/BACKEND_SPEC.md exactly.
 *
 * Still (assumed), because the spec leaves them open:
 * - the item shape inside `errors[]` of a 400 response
 * - whether `gender` is sent to /publish-ad
 * - whether `callToAction` from /generate-ad is sent back to /publish-ad
 * - where `tone` / `targetAudience` come from (the UI asks the user)
 * - the body of non-validation (Meta) error responses
 */

/** Meta IDs can exceed JS safe integers; accept numbers defensively but keep strings. */
const MetaIdSchema = z.union([z.string().min(1), z.number()]).transform(String)

// ---------- POST /generate-ad ----------

export const GenerateAdRequestSchema = z.object({
  product: z.string().min(1),
  targetAudience: z.string().min(1),
  adObjective: GoalSchema,
  tone: z.string().min(1),
  mediaUrl: z.url(),
  mediaType: MediaTypeSchema,
})
export type GenerateAdRequest = z.infer<typeof GenerateAdRequestSchema>

export const AdPreviewDataSchema = z.object({
  headlines: z.array(z.string()).min(1),
  primaryTexts: z.array(z.string()).min(1),
  descriptions: z.array(z.string()),
  /** Meta CTA type, e.g. `LEARN_MORE`. */
  callToAction: z.string().min(1),
})
export type AdPreviewData = z.infer<typeof AdPreviewDataSchema>

export const GenerateAdResponseSchema = z.object({
  status: z.literal('success'),
  adPreviewData: AdPreviewDataSchema,
})
export type GenerateAdResponse = z.infer<typeof GenerateAdResponseSchema>

// ---------- POST /publish-ad ----------

export const AdVariationSchema = z.object({
  headline: z.string().min(1),
  primaryText: z.string().min(1),
  description: z.string(),
})
export type AdVariation = z.infer<typeof AdVariationSchema>

/** Everything /publish-ad needs except the copy; built from the brief at generate time. */
export const PublishAdDraftSchema = z.object({
  businessName: z.string().min(1),
  product: z.string().min(1),
  campaignGoal: GoalSchema,
  /** ISO-2, e.g. `PK`. */
  country: z.string().length(2),
  ageMin: z.number().int().min(AGE_MIN).max(AGE_MAX),
  ageMax: z.number().int().min(AGE_MIN).max(AGE_MAX),
  /** Plain PKR amount per day. */
  dailyBudget: z.number().min(MIN_DAILY_BUDGET_PKR),
  /** ISO-8601 UTC without milliseconds, e.g. `2026-10-30T10:00:00Z`. */
  startDate: z.iso.datetime(),
  /** Landing page URL, or a WhatsApp click-to-chat link (`https://wa.me/923001234567`). */
  destinationUrl: z.url(),
  mediaUrl: z.url(),
  /** (assumed) Not in the spec's example; sent because the form collects it. */
  gender: GenderSchema.optional(),
})
export type PublishAdDraft = z.infer<typeof PublishAdDraftSchema>

export const PublishAdRequestSchema = PublishAdDraftSchema.extend({
  adVariations: z.array(AdVariationSchema).min(1).max(3),
  /** (assumed) Not in the spec's example; the CTA returned by /generate-ad. */
  callToAction: z.string().min(1).optional(),
})
export type PublishAdRequest = z.infer<typeof PublishAdRequestSchema>

/** Extra fields are kept (loose object); any `...Id` field is shown in the UI. */
export const MetaRecordSchema = z.looseObject({
  adAccountId: z.string(),
  pageId: MetaIdSchema,
  campaignId: MetaIdSchema,
  adsetId: MetaIdSchema,
  creativeId: MetaIdSchema,
  /** e.g. `PAUSED`. */
  overallStatus: z.string(),
  budgetPKR: z.number(),
  targetCountry: z.string(),
  adsManagerUrl: z.url(),
})
export type MetaRecord = z.infer<typeof MetaRecordSchema>

export const PublishAdResponseSchema = z.object({
  status: z.literal('success'),
  message: z.string(),
  metaRecord: MetaRecordSchema,
})
export type PublishAdResponse = z.infer<typeof PublishAdResponseSchema>

// ---------- POST /activate-campaignb ----------

export const ActivateCampaignRequestSchema = z.object({
  campaignId: z.string().min(1),
  approved: z.literal(true),
})
export type ActivateCampaignRequest = z.infer<typeof ActivateCampaignRequestSchema>

export const ActivateCampaignResponseSchema = z.object({
  status: z.literal('success'),
  message: z.string(),
  campaignId: MetaIdSchema,
  adsManagerUrl: z.url(),
})
export type ActivateCampaignResponse = z.infer<typeof ActivateCampaignResponseSchema>

// ---------- Errors ----------

/** (assumed) The spec doesn't define the items; strings and `{ field, message }` are handled. */
export const ValidationErrorItemSchema = z.union([
  z.string(),
  z.looseObject({
    field: z.string().optional(),
    path: z.string().optional(),
    message: z.string(),
  }),
])

/** HTTP 400 body (budget < 300 PKR or missing fields). */
export const ValidationErrorBodySchema = z.object({
  status: z.literal('validation_error'),
  errors: z.array(ValidationErrorItemSchema),
})
export type ValidationErrorBody = z.infer<typeof ValidationErrorBodySchema>
