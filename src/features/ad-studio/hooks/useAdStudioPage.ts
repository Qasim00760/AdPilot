import { useCallback, useEffect, useMemo, useState } from 'react'
import { useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { isApiError } from '@/api/errors'
import { readStored, removeStored, writeStored } from '@/lib/storage'
import {
  completedSections,
  VISITED_SECTIONS_STORAGE_KEY,
  VisitedSectionsSchema,
} from '../model/briefCompletion'
import { setBriefNavState } from '../model/briefNavStore'
import {
  BRIEF_SECTION_IDS,
  BRIEF_SECTIONS,
  isBriefSectionId,
  sectionForField,
  type BriefSectionId,
} from '../model/briefSections'
import { useAdStudio } from './useAdStudio'
import { useBriefForm } from './useBriefForm'
import { useBriefSection } from './useBriefSection'

export type MobileView = 'edit' | 'preview'

/** Wires the brief form to the studio state machine and owns page-level actions. */
export function useAdStudioPage() {
  const studio = useAdStudio()
  const brief = useBriefForm()
  const section = useBriefSection()
  const [mobileView, setMobileView] = useState<MobileView>('edit')
  /** Server messages that couldn't be attached to a form field. */
  const [unmatchedBriefErrors, setUnmatchedBriefErrors] = useState<string[]>([])

  const { form } = brief
  const { openSection, sectionId } = section
  const busy = studio.operation !== null || form.formState.isSubmitting

  /** Opens the first section with an error and focuses its first invalid field. */
  const revealFirstError = useCallback(() => {
    const target = BRIEF_SECTIONS.find((s) => s.fields.some((f) => form.getFieldState(f).invalid))
    if (!target) return
    openSection(target.id)
    // Wait for the section to mount before focusing.
    window.setTimeout(() => {
      const field = target.fields.find((f) => form.getFieldState(f).invalid)
      if (field) form.setFocus(field)
    }, 0)
  }, [form, openSection])

  const submitBrief = form.handleSubmit(async (values) => {
    setUnmatchedBriefErrors([])
    try {
      await studio.generateFromBrief(values)
      setMobileView('edit')
      toast.success('Ad copies are ready. Review and edit them below.')
    } catch (error) {
      if (isApiError(error) && error.code === 'VALIDATION_ERROR') {
        setUnmatchedBriefErrors(brief.applyServerErrors(error.fieldErrors))
        revealFirstError()
      }
    }
  }, revealFirstError)

  // Tell the app sidebar which sections can be opened and which have errors.
  const invalidSections = [
    ...new Set(
      Object.keys(form.formState.errors)
        .map(sectionForField)
        .filter((id): id is BriefSectionId => id !== undefined),
    ),
  ]
  const invalidKey = invalidSections.join(',')

  // Steps the user has opened; kept with the draft so ticks survive a refresh.
  const [visited, setVisited] = useState<readonly BriefSectionId[]>(
    () => readStored(VISITED_SECTIONS_STORAGE_KEY, VisitedSectionsSchema) ?? [],
  )
  useEffect(() => {
    setVisited((current) => (current.includes(sectionId) ? current : [...current, sectionId]))
  }, [sectionId])
  useEffect(() => {
    if (visited.length === 0) removeStored(VISITED_SECTIONS_STORAGE_KEY)
    else writeStored(VISITED_SECTIONS_STORAGE_KEY, visited)
  }, [visited])

  // Which steps show a tick (display only).
  const values = useWatch({ control: form.control })
  const completedKey = useMemo(
    () => completedSections(values, visited).join(','),
    [values, visited],
  )

  const stage = studio.state.stage
  const editable = stage === 'brief' && !busy
  useEffect(() => {
    setBriefNavState({
      stage,
      editable,
      invalidSections: invalidKey.split(',').filter(isBriefSectionId),
      completedSections: completedKey.split(',').filter(isBriefSectionId),
    })
  }, [stage, editable, invalidKey, completedKey])

  const { loadExample: loadExampleBrief, clear: clearBrief } = brief
  const { reset: resetStudio } = studio

  const loadExample = useCallback(() => {
    loadExampleBrief()
    setVisited(BRIEF_SECTION_IDS)
    setUnmatchedBriefErrors([])
    toast.success('Example brief loaded')
  }, [loadExampleBrief])

  const editBrief = useCallback(() => {
    resetStudio()
    setMobileView('edit')
  }, [resetStudio])

  const discard = useCallback(() => {
    resetStudio()
    clearBrief()
    setVisited([])
    setUnmatchedBriefErrors([])
    setMobileView('edit')
    openSection('business')
    toast('Discarded. Start a new ad any time.')
  }, [clearBrief, openSection, resetStudio])

  return {
    studio,
    form,
    section,
    busy,
    mobileView,
    setMobileView,
    unmatchedBriefErrors,
    submitBrief,
    loadExample,
    editBrief,
    discard,
  }
}
