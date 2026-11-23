import { describe, expect, it } from 'vitest'
import { exampleBrief } from '@/features/ad-studio/model/briefDefaults'
import { AdBriefSchema } from '@/types/brief'

describe('daily budget validation', () => {
  it('rejects a budget below PKR 300', () => {
    const result = AdBriefSchema.safeParse({ ...exampleBrief(), dailyBudget: '299' })

    expect(result.success).toBe(false)
  })

  it('accepts the PKR 300 minimum', () => {
    const result = AdBriefSchema.safeParse({ ...exampleBrief(), dailyBudget: '300' })

    expect(result.success).toBe(true)
  })
})