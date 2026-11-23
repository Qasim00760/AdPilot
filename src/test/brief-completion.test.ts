import { describe, expect, it } from 'vitest'
import { completedSections } from '@/features/ad-studio/model/briefCompletion'
import { emptyBrief, exampleBrief } from '@/features/ad-studio/model/briefDefaults'
import { BRIEF_SECTION_IDS } from '@/features/ad-studio/model/briefSections'

describe('completed brief steps', () => {
  it('shows no completed step in an untouched brief', () => {
    expect(completedSections(emptyBrief(), ['business'])).toEqual([])
  })

  it('completes the preselected location once it has been opened', () => {
    expect(completedSections(emptyBrief(), ['business', 'location'])).toEqual(['location'])
  })

  it('completes filled sections without a visit, except preselected ones', () => {
    expect(completedSections(exampleBrief(), [])).not.toContain('location')
    expect(completedSections(exampleBrief(), [])).toContain('business')
  })

  it('completes every section of a filled and reviewed brief', () => {
    expect(completedSections(exampleBrief(), BRIEF_SECTION_IDS)).toEqual([...BRIEF_SECTION_IDS])
  })
})
