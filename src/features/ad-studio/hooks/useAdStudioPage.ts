import { useCallback, useEffect, useMemo, useState } from 'react'
import { useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { isApiError } from '@/api/errors'
import { useConfirmLeave } from '@/hooks/useConfirmLeave'
import { removeStored } from '@/lib/storage'
import { AdBriefSchema } from '@/types/brief'
import { setBriefNavState } from '../model/briefNavStore'
import {
  BRIEF_SECTIONS,
  isBriefSectionId,
  sectionForField,
  type BriefSectionId,
} from '../model/briefSections'
import { useAdStudio } from './useAdStudio'
import { useBriefForm } from './useBriefForm'
import { useBriefSection } from './useBriefSection'

export type MobileView = 'edit' | 'preview'

/** Written by older versions, which restored the form after a refresh. */
const OLD_STORAGE_KEYS = [
  'adpilot.briefDraft.v1',
  'adpilot.briefDraft.v2',
  'adpilot.briefDraft.v3',
  'adpilot.briefVisited.v1',
  'adpilot.studio.v1',
  'adpilot.studio.v2',
]

/** Wires the brief form to the studio state machine and owns page-level actions. */
export function useAdStudioPage() {
  const studio = useAdStudio()
  const brief = useBriefForm()
  const section = useBriefSection()
  const [mobileView, setMobileView] = useState<MobileView>('edit')
  /** Server messages that couldn't be attached to a form field. */
  const [unmatchedBriefErrors, setUnmatchedBriefErrors] = useState<string[]>([])

  const { form } = brief
  const { openSection, resetSection } = section
  const busy = studio.operation !== null || form.formState.isSubmitting

  // A refresh starts a new ad: blank form, first step, nothing left over from earlier.
  useEffect(() => {
    OLD_STORAGE_KEYS.forEach(removeStored)
    resetSection()
  }, [resetSection])

  // Generated copy and the link to a paused campaign can't be brought back after leaving.
  useConfirmLeave(
    busy || studio.state.stage === 'copies' || studio.state.stage === 'published',
  )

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

  // A step is "completed" when all its fields pass the brief schema (display only).
  const values = useWatch({ control: form.control })
  const completedKey = useMemo(() => {
    const result = AdBriefSchema.safeParse(values)
    const failing = new Set(
      result.success
        ? []
        : result.error.issues.map((issue) => sectionForField(issue.path.join('.'))),
    )
    return BRIEF_SECTIONS.filter((s) => !failing.has(s.id))
      .map((s) => s.id)
      .join(',')
  }, [values])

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
