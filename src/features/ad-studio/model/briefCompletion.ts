import { z } from 'zod'
import { AdBriefSchema } from '@/types/brief'
import { emptyBrief } from './briefDefaults'
import { BRIEF_SECTION_IDS, sectionForField, type BriefSectionId } from './briefSections'

export const VISITED_SECTIONS_STORAGE_KEY = 'adpilot.briefVisited.v1'

export const VisitedSectionsSchema = z.array(z.enum(BRIEF_SECTION_IDS))

/** Sections whose fields all pass the brief schema. */
function validSections(values: unknown): BriefSectionId[] {
  const result = AdBriefSchema.safeParse(values)
  if (result.success) return [...BRIEF_SECTION_IDS]
  const failing = new Set(result.error.issues.map((issue) => sectionForField(issue.path.join('.'))))
  return BRIEF_SECTION_IDS.filter((id) => !failing.has(id))
}

/**
 * Sections to show as completed. One that is already valid in a blank brief (e.g. the
 * preselected country) only counts once the user has opened it.
 */
export function completedSections(
  values: unknown,
  visited: readonly BriefSectionId[],
): BriefSectionId[] {
  const prefilled = validSections(emptyBrief())
  return validSections(values).filter((id) => !prefilled.includes(id) || visited.includes(id))
}
