import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useState } from 'react'
import { useForm, type DefaultValues, type FieldPath } from 'react-hook-form'
import { toBriefFieldPath } from '@/api/ads'
import { AdBriefSchema, type AdBrief, type AdBriefInput } from '@/types/brief'
import { emptyBrief, exampleBrief } from '../model/briefDefaults'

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

/** The brief form: validation, example data and server-error mapping. */
export function useBriefForm() {
  // Never saved: a page refresh starts with a blank brief.
  const [defaultValues] = useState<DefaultValues<AdBriefInput>>(emptyBrief)

  const form = useForm<AdBriefInput, any, AdBrief>({
    resolver: zodResolver(AdBriefSchema),
    defaultValues,
    mode: 'onTouched',
  })

  const loadExample = useCallback(() => {
    form.reset(exampleBrief())
  }, [form])

  const clear = useCallback(() => {
    form.reset(emptyBrief())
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
