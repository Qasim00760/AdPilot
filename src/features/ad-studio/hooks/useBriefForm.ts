import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import { useForm, type DefaultValues, type FieldPath } from 'react-hook-form'
import { toBriefFieldPath } from '@/api/ads'
import { readStored, removeStored, writeStored } from '@/lib/storage'
import { AdBriefSchema, type AdBrief, type AdBriefInput } from '@/types/brief'
import {
  BRIEF_DRAFT_STORAGE_KEY,
  BriefDraftSchema,
  emptyBrief,
  exampleBrief,
} from '../model/briefDefaults'

const AUTOSAVE_DELAY_MS = 400

const BRIEF_FIELD_PATHS = [
  'businessName',
  'product',
  'tone',
  'goal',
  'country',
  'ageMin',
  'ageMax',
  'gender',
  'targetAudience',
  'dailyBudget',
  'startDate',
  'mediaType',
  'mediaUrl',
  'websiteUrl',
  'whatsappNumber',
] as const satisfies readonly FieldPath<AdBriefInput>[]

function asBriefFieldPath(path: string): FieldPath<AdBriefInput> | undefined {
  return BRIEF_FIELD_PATHS.find((known) => known === path)
}

/** The brief form: validation, draft autosave, example data and server-error mapping. */
export function useBriefForm() {
  const [defaultValues] = useState<DefaultValues<AdBriefInput>>(() => {
    const values = {
      ...emptyBrief(),
      ...readStored(BRIEF_DRAFT_STORAGE_KEY, BriefDraftSchema),
    }
    return Object.fromEntries(
      Object.entries(values).filter(([, value]) => value !== undefined),
    ) as DefaultValues<AdBriefInput>
  })

  const form = useForm<AdBriefInput, any, AdBrief>({
    resolver: zodResolver(AdBriefSchema),
    defaultValues,
    mode: 'onTouched',
  })

  // Save the draft (debounced) so a refresh doesn't lose typed data.
  useEffect(() => {
    let timer: number | undefined
    const unsubscribe = form.subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        window.clearTimeout(timer)
        timer = window.setTimeout(() => {
          writeStored(BRIEF_DRAFT_STORAGE_KEY, values)
        }, AUTOSAVE_DELAY_MS)
      },
    })
    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [form])

  const loadExample = useCallback(() => {
    form.reset(exampleBrief())
  }, [form])

  const clear = useCallback(() => {
    form.reset(emptyBrief())
    removeStored(BRIEF_DRAFT_STORAGE_KEY)
  }, [form])

  /** Shows server field errors inline; returns messages that matched no form field. */
  const applyServerErrors = useCallback(
    (fieldErrors: Record<string, string>): string[] => {
      const unmatched: string[] = []
      let focused = false
      for (const [wirePath, message] of Object.entries(fieldErrors)) {
        const path = asBriefFieldPath(toBriefFieldPath(wirePath, form.getValues('goal')))
        if (!path) {
          unmatched.push(message)
          continue
        }
        form.setError(path, { type: 'server', message }, { shouldFocus: !focused })
        focused = true
      }
      return unmatched
    },
    [form],
  )

  return { form, loadExample, clear, applyServerErrors }
}
