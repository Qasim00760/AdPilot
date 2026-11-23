import {
  Building2Icon,
  ImageIcon,
  MapPinIcon,
  TargetIcon,
  UsersIcon,
  WalletIcon,
  type LucideIcon,
} from 'lucide-react'
import type { FieldPath } from 'react-hook-form'
import type { AdBriefInput } from '@/types/brief'

export const BRIEF_SECTION_IDS = [
  'business',
  'goal',
  'location',
  'audience',
  'budget',
  'creative',
] as const
export type BriefSectionId = (typeof BRIEF_SECTION_IDS)[number]

export interface BriefSection {
  id: BriefSectionId
  label: string
  /** Compact label for the top-bar stepper. */
  shortLabel: string
  icon: LucideIcon
  /** Fields validated before leaving the section with "Next". */
  fields: readonly FieldPath<AdBriefInput>[]
}

export const BRIEF_SECTIONS: readonly BriefSection[] = [
  {
    id: 'business',
    label: 'Business',
    shortLabel: 'Business',
    icon: Building2Icon,
    fields: ['businessName', 'product', 'tone'],
  },
  { id: 'goal', label: 'Goal', shortLabel: 'Goal', icon: TargetIcon, fields: ['goal'] },
  {
    id: 'location',
    label: 'Location',
    shortLabel: 'Location',
    icon: MapPinIcon,
    fields: ['country'],
  },
  {
    id: 'audience',
    label: 'Audience',
    shortLabel: 'Audience',
    icon: UsersIcon,
    fields: ['ageMin', 'ageMax', 'gender', 'targetAudience'],
  },
  {
    id: 'budget',
    label: 'Budget & schedule',
    shortLabel: 'Budget',
    icon: WalletIcon,
    fields: ['dailyBudget', 'startDate'],
  },
  {
    id: 'creative',
    label: 'Creative & destination',
    shortLabel: 'Creative',
    icon: ImageIcon,
    fields: ['mediaType', 'mediaUrl', 'websiteUrl', 'whatsappNumber'],
  },
]

/** URL search param holding the open section, e.g. `/?section=goal`. */
export const SECTION_PARAM = 'section'

export function isBriefSectionId(value: string | null): value is BriefSectionId {
  return BRIEF_SECTION_IDS.some((id) => id === value)
}

export function sectionHref(id: BriefSectionId): string {
  return `/?${SECTION_PARAM}=${id}`
}

/** Section that owns a top-level form field (e.g. `location` for `location.city`). */
export function sectionForField(path: string): BriefSectionId | undefined {
  const root = path.split('.')[0]
  return BRIEF_SECTIONS.find((section) =>
    section.fields.some((field) => field.split('.')[0] === root),
  )?.id
}
