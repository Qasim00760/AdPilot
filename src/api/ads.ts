import {
  ActivateCampaignResponseSchema,
  GenerateAdResponseSchema,
  PublishAdResponseSchema,
  type ActivateCampaignRequest,
  type ActivateCampaignResponse,
  type AdPreviewData,
  type AdVariation,
  type GenerateAdRequest,
  type PublishAdDraft,
  type PublishAdRequest,
  type PublishAdResponse,
} from '@/types/ad-api'
import { goalUsesWebsite, type AdBrief, type Goal } from '@/types/brief'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

/*
 * Ad endpoints. All mapping between the UI's brief and the n8n field names
 * lives here, so a renamed backend field is a one-line change in this file.
 */

/** `https://wa.me/<digits>`: WhatsApp click-to-chat link for an E.164 number. */
function whatsappLink(phoneE164: string): string {
  return `https://wa.me/${phoneE164.replace(/\D/g, '')}`
}

/** `datetime-local` → `2026-10-30T10:00:00Z` (UTC, no milliseconds, as in the spec). */
function toIsoUtc(dateTimeLocal: string): string {
  return new Date(dateTimeLocal).toISOString().replace(/\.\d{3}Z$/, 'Z')
}

/** Validated brief → /generate-ad body. */
export function toGenerateRequest(brief: AdBrief): GenerateAdRequest {
  return {
    product: brief.product,
    targetAudience: brief.targetAudience,
    adObjective: brief.goal,
    tone: brief.tone,
    mediaUrl: brief.mediaUrl,
    mediaType: brief.mediaType,
  }
}

/** Validated brief → /publish-ad body without the copy (added at publish time). */
export function toPublishDraft(brief: AdBrief): PublishAdDraft {
  return {
    businessName: brief.businessName,
    product: brief.product,
    campaignGoal: brief.goal,
    country: brief.country,
    ageMin: brief.ageMin,
    ageMax: brief.ageMax,
    dailyBudget: brief.dailyBudget,
    startDate: toIsoUtc(brief.startDate),
    destinationUrl: goalUsesWebsite(brief.goal)
      ? brief.websiteUrl
      : whatsappLink(brief.whatsappNumber),
    mediaUrl: brief.mediaUrl,
    gender: brief.gender,
  }
}

const FIELD_ALIASES: Record<string, string> = {
  adObjective: 'goal',
  campaignGoal: 'goal',
}

/**
 * Maps a field name from a 400 `validation_error` (wire names) to the brief form's
 * field path. `destinationUrl` belongs to whichever destination field the goal shows.
 */
export function toBriefFieldPath(wirePath: string, goal: Goal | undefined): string {
  if (wirePath === 'destinationUrl') {
    return goalUsesWebsite(goal) ? 'websiteUrl' : 'whatsappNumber'
  }
  return FIELD_ALIASES[wirePath] ?? wirePath
}

export async function generateAd(request: GenerateAdRequest): Promise<AdPreviewData> {
  const response = await apiRequest({
    endpoint: endpoints.ads.generate,
    body: request,
    schema: GenerateAdResponseSchema,
  })
  return response.adPreviewData
}

export function publishAd(input: {
  draft: PublishAdDraft
  variations: AdVariation[]
  callToAction: string
}): Promise<PublishAdResponse> {
  const body: PublishAdRequest = {
    ...input.draft,
    adVariations: input.variations.map((variation) => ({
      headline: variation.headline.trim(),
      primaryText: variation.primaryText.trim(),
      description: variation.description.trim(),
    })),
    callToAction: input.callToAction,
  }
  return apiRequest({ endpoint: endpoints.ads.publish, body, schema: PublishAdResponseSchema })
}

export function activateCampaign(campaignId: string): Promise<ActivateCampaignResponse> {
  const body: ActivateCampaignRequest = { campaignId, approved: true }
  return apiRequest({
    endpoint: endpoints.ads.activate,
    body,
    schema: ActivateCampaignResponseSchema,
  })
}
