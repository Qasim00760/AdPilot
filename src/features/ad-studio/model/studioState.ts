import type { GenerateAdRequest, MetaRecord, PublishAdDraft } from '@/types/ad-api'

export const STAGES = ['brief', 'copies', 'published', 'live'] as const
export type Stage = (typeof STAGES)[number]

/** Editable copy; may be temporarily empty while the user types. */
export interface EditableVariation {
  headline: string
  primaryText: string
  description: string
}

/** Everything after the brief. Kept in memory only: a page refresh starts a new ad. */
export interface StudioState {
  stage: Stage
  /** Exact body sent to /generate-ad (re-sent by "Regenerate"). */
  generateRequest: GenerateAdRequest | null
  /** /publish-ad body minus the copy, captured from the brief at generate time. */
  publishDraft: PublishAdDraft | null
  variations: EditableVariation[]
  callToAction: string | null
  activeVariation: number
  metaRecord: MetaRecord | null
  activatedAt: string | null
}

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
