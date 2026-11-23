import { z } from 'zod'
import { GenerateAdRequestSchema, MetaRecordSchema, PublishAdDraftSchema } from '@/types/ad-api'

export const STAGES = ['brief', 'copies', 'published', 'live'] as const
export type Stage = (typeof STAGES)[number]

/** Editable copy; may be temporarily empty while the user types. */
export const EditableVariationSchema = z.object({
  headline: z.string(),
  primaryText: z.string(),
  description: z.string(),
})
export type EditableVariation = z.infer<typeof EditableVariationSchema>

/**
 * Everything after the brief, persisted so a refresh never loses generated copy
 * or, more importantly, the IDs of objects already created in Meta.
 */
export const StudioStateSchema = z.object({
  stage: z.enum(STAGES),
  /** Exact body sent to /generate-ad (re-sent by "Regenerate"). */
  generateRequest: GenerateAdRequestSchema.nullable(),
  /** /publish-ad body minus the copy, captured from the brief at generate time. */
  publishDraft: PublishAdDraftSchema.nullable(),
  variations: z.array(EditableVariationSchema),
  callToAction: z.string().nullable(),
  activeVariation: z.number().int().nonnegative(),
  metaRecord: MetaRecordSchema.nullable(),
  activatedAt: z.string().nullable(),
})
export type StudioState = z.infer<typeof StudioStateSchema>

/** Bumped from v1 when the request shapes changed to match the backend spec. */
export const STUDIO_STORAGE_KEY = 'adpilot.studio.v2'

export const INITIAL_STUDIO_STATE: StudioState = {
  stage: 'brief',
  generateRequest: null,
  publishDraft: null,
  variations: [],
  callToAction: null,
  activeVariation: 0,
  metaRecord: null,
  activatedAt: null,
}
