import { http, HttpResponse } from 'msw'
import { apiUrl } from '@/api/client'
import { endpoints } from '@/api/endpoints'
import {
  ActivateCampaignRequestSchema,
  GenerateAdRequestSchema,
  PublishAdRequestSchema,
  type ActivateCampaignResponse,
  type GenerateAdResponse,
  type PublishAdResponse,
} from '@/types/ad-api'
import { buildMockAdCopy } from '../fixtures/adCopy'
import { fakeMetaId, maybeServerError, parseBody, simulateLatency, validationError } from '../utils'

/** Fixed Meta assets from docs/BACKEND_SPEC.md. */
const AD_ACCOUNT_ID = 'act_2058342001485700'
const PAGE_ID = '1247875251747424'
const ADS_MANAGER_URL = `https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${AD_ACCOUNT_ID.replace('act_', '')}`

/** Phrases Meta's ad policies tend to reject; lets demos exercise server-side field errors. */
const POLICY_TRIGGER = /100%\s*guaranteed/i

export const adHandlers = [
  http.post(apiUrl(endpoints.ads.generate.path), async ({ request }) => {
    await simulateLatency(3000, 5500)
    const failure = maybeServerError()
    if (failure) return failure

    const parsed = await parseBody(request, GenerateAdRequestSchema)
    if ('error' in parsed) return parsed.error

    if (POLICY_TRIGGER.test(parsed.data.product)) {
      return validationError([
        {
          field: 'product',
          message: 'Avoid absolute claims like "100% guaranteed"; Meta ad policy may reject them.',
        },
      ])
    }

    const body: GenerateAdResponse = {
      status: 'success',
      adPreviewData: buildMockAdCopy(parsed.data),
    }
    return HttpResponse.json(body)
  }),

  http.post(apiUrl(endpoints.ads.publish.path), async ({ request }) => {
    await simulateLatency(5000, 8000)
    const failure = maybeServerError()
    if (failure) return failure

    const parsed = await parseBody(request, PublishAdRequestSchema)
    if ('error' in parsed) return parsed.error

    const body: PublishAdResponse = {
      status: 'success',
      message: 'Campaign draft created successfully in PAUSED status! Ready for review.',
      metaRecord: {
        adAccountId: AD_ACCOUNT_ID,
        pageId: PAGE_ID,
        campaignId: fakeMetaId(),
        adsetId: fakeMetaId(),
        creativeId: fakeMetaId(),
        overallStatus: 'PAUSED',
        budgetPKR: parsed.data.dailyBudget,
        targetCountry: parsed.data.country,
        adsManagerUrl: ADS_MANAGER_URL,
      },
    }
    return HttpResponse.json(body)
  }),

  http.post(apiUrl(endpoints.ads.activate.path), async ({ request }) => {
    await simulateLatency(2000, 3500)
    const failure = maybeServerError()
    if (failure) return failure

    const parsed = await parseBody(request, ActivateCampaignRequestSchema)
    if ('error' in parsed) return parsed.error

    const body: ActivateCampaignResponse = {
      status: 'success',
      message: 'Campaign is now LIVE on Meta!',
      campaignId: parsed.data.campaignId,
      adsManagerUrl: ADS_MANAGER_URL,
    }
    return HttpResponse.json(body)
  }),
]
