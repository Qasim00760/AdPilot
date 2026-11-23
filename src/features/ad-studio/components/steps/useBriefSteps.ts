import { useRouterState } from '@tanstack/react-router'
import { routes } from '@/lib/routes'
import { stepStatus, useBriefNavState, type StepStatus } from '../../model/briefNavStore'
import {
  BRIEF_SECTIONS,
  isBriefSectionId,
  SECTION_PARAM,
  type BriefSection,
} from '../../model/briefSections'

export interface BriefStep extends BriefSection {
  number: number
  status: StepStatus
}

/** The six brief steps with their status, for the top-bar stepper and the sidebar. */
export function useBriefSteps() {
  const nav = useBriefNavState()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const search = useRouterState({ select: (state) => state.location.search })
  const raw = search[SECTION_PARAM]
  const onStudio = pathname === routes.home()
  const activeId =
    onStudio && nav.stage === 'brief'
      ? typeof raw === 'string' && isBriefSectionId(raw)
        ? raw
        : 'business'
      : null

  const steps: BriefStep[] = BRIEF_SECTIONS.map((section, index) => ({
    ...section,
    number: index + 1,
    status: stepStatus(nav, section.id, activeId),
  }))

  return { steps, editable: nav.editable && onStudio, stage: nav.stage, onStudio }
}
