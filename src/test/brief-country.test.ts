import { describe, expect, it } from 'vitest'
import { emptyBrief, exampleBrief } from '@/features/ad-studio/model/briefDefaults'
import { AdBriefSchema } from '@/types/brief'

describe('target country', () => {
  it('is not preselected', () => {
    expect(emptyBrief().country).toBe('')
  })

  it('is required', () => {
    const result = AdBriefSchema.safeParse({ ...exampleBrief(), country: '' })

    expect(result.error?.issues.map((issue) => issue.message)).toEqual(['Choose a country'])
  })
})
