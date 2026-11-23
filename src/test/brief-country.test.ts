import { beforeEach, describe, expect, it } from 'vitest'
import {
  emptyBrief,
  exampleBrief,
  readBriefDraft,
} from '@/features/ad-studio/model/briefDefaults'
import { AdBriefSchema } from '@/types/brief'

describe('target country', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('is not preselected', () => {
    expect(emptyBrief().country).toBe('')
  })

  it('is required', () => {
    const result = AdBriefSchema.safeParse({ ...exampleBrief(), country: '' })

    expect(result.error?.issues.map((issue) => issue.message)).toEqual(['Choose a country'])
  })

  it('is dropped from older drafts, keeping the other fields', () => {
    localStorage.setItem(
      'adpilot.briefDraft.v2',
      JSON.stringify({ businessName: 'Devsil', country: 'PK' }),
    )

    expect(readBriefDraft()).toEqual({ businessName: 'Devsil' })
  })

  it('is kept in current drafts', () => {
    localStorage.setItem('adpilot.briefDraft.v3', JSON.stringify({ country: 'AE' }))

    expect(readBriefDraft()).toEqual({ country: 'AE' })
  })
})
