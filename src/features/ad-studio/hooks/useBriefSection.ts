import { useCallback } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import {
  BRIEF_SECTIONS,
  isBriefSectionId,
  SECTION_PARAM,
  type BriefSectionId,
} from '../model/briefSections'

/** The open brief section, kept in the URL (`?section=goal`) so the sidebar can link to it. */
export function useBriefSection() {
  const search = useRouterState({ select: (state) => state.location.search })
  const raw = search[SECTION_PARAM]
  const sectionId: BriefSectionId =
    typeof raw === 'string' && isBriefSectionId(raw) ? raw : 'business'
  const navigate = useNavigate({ from: '/' })
  const index = BRIEF_SECTIONS.findIndex((section) => section.id === sectionId)

  const openSection = useCallback(
    (id: BriefSectionId) => {
      void navigate({ search: (previous) => ({ ...previous, section: id }) })
    },
    [navigate],
  )

  /** Back to the first section without adding a history entry. */
  const resetSection = useCallback(() => {
    void navigate({ search: {}, replace: true })
  }, [navigate])

  return {
    sectionId,
    index,
    previous: BRIEF_SECTIONS[index - 1],
    next: BRIEF_SECTIONS[index + 1],
    openSection,
    resetSection,
  }
}
