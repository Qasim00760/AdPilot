import { useWatch, type Control } from 'react-hook-form'
import type { AdPreviewContent } from '@/features/ad-preview/previewParts'
import { metaConnection } from '@/features/connection/metaConnection'
import { displayDomain } from '@/lib/format'
import { ctaLabel, DEFAULT_CTA_BY_GOAL } from '@/lib/options'
import { goalUsesWebsite, type AdBrief, type AdBriefInput } from '@/types/brief'
import type { StudioState } from '../model/studioState'

/**
 * What the feed preview shows: live form values while writing the brief,
 * then the selected generated (and edited) variation. Empty text renders as skeletons.
 */
export function usePreviewContent(
  control: Control<AdBriefInput, unknown, AdBrief>,
  state: StudioState,
): AdPreviewContent {
  const values = useWatch({ control })
  const variation = state.variations[state.activeVariation]
  const { publishDraft, generateRequest } = state

  if (state.stage !== 'brief' && publishDraft && generateRequest && variation) {
    const usesWebsite = goalUsesWebsite(publishDraft.campaignGoal)
    const linkCaption = usesWebsite
      ? displayDomain(publishDraft.destinationUrl)
      : 'WhatsApp'
    return {
      pageName: metaConnection?.pageName ?? publishDraft.businessName,
      ...(metaConnection?.pictureUrl ? { pageAvatarUrl: metaConnection.pictureUrl } : {}),
      primaryText: variation.primaryText.trim(),
      headline: variation.headline.trim(),
      description: variation.description,
      ctaLabel: ctaLabel(state.callToAction ?? DEFAULT_CTA_BY_GOAL[publishDraft.campaignGoal]),
      mediaUrl: publishDraft.mediaUrl,
      mediaType: generateRequest.mediaType,
      ...(linkCaption ? { linkCaption } : {}),
      isWhatsApp: !usesWebsite,
    }
  }

  const usesWebsite = goalUsesWebsite(values.goal)
  const mediaUrl = values.mediaUrl?.startsWith('https://') ? values.mediaUrl : undefined
  const linkCaption = usesWebsite ? displayDomain(values.websiteUrl ?? '') : 'WhatsApp'
  return {
    pageName: metaConnection?.pageName ?? (values.businessName?.trim() || 'Your Page'),
    ...(metaConnection?.pictureUrl ? { pageAvatarUrl: metaConnection.pictureUrl } : {}),
    primaryText: values.product?.trim() ?? '',
    headline: values.businessName?.trim() ?? '',
    ctaLabel: ctaLabel(values.goal ? DEFAULT_CTA_BY_GOAL[values.goal] : 'LEARN_MORE'),
    ...(mediaUrl ? { mediaUrl } : {}),
    mediaType: values.mediaType ?? 'image',
    ...(linkCaption ? { linkCaption } : {}),
    isWhatsApp: values.goal === 'MESSAGES',
  }
}
