import { ArrowLeftIcon, ArrowRightIcon, WandSparklesIcon } from 'lucide-react'
import { useEffect, useRef, type ComponentType, type FormEvent, type ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'
import { ApiErrorAlert } from '@/components/shared/ApiErrorAlert'
import { Button } from '@/components/ui/button'
import type { AdBrief, AdBriefInput } from '@/types/brief'
import type { useBriefSection } from '../../hooks/useBriefSection'
import { BRIEF_SECTIONS, type BriefSectionId } from '../../model/briefSections'
import { OperationProgress } from '../OperationProgress'
import { AudienceFields } from './AudienceFields'
import { BudgetFields } from './BudgetFields'
import { BusinessFields } from './BusinessFields'
import { CreativeFields } from './CreativeFields'
import { GoalField } from './GoalField'
import { LocationFields } from './LocationFields'

const SECTION_COMPONENTS: Record<BriefSectionId, ComponentType> = {
  business: BusinessFields,
  goal: GoalField,
  location: LocationFields,
  audience: AudienceFields,
  budget: BudgetFields,
  creative: CreativeFields,
}

interface BriefStageProps {
  section: ReturnType<typeof useBriefSection>
  onSubmit: (event?: FormEvent) => Promise<void>
  error: unknown
  unmatchedErrors: string[]
  /** Focus the section on mount (after returning from a later stage). */
  focusHeading: boolean
  /** Compact actions menu shown beside the section heading. */
  actions: ReactNode
}

/** The brief, one section at a time. Sections open from the sidebar, the stepper or Back / Next. */
export function BriefStage({
  section,
  onSubmit,
  error,
  unmatchedErrors,
  focusHeading,
  actions,
}: BriefStageProps) {
  const { formState, trigger } = useFormContext<AdBriefInput, any, AdBrief>()
  const generating = formState.isSubmitting
  const errorCount = Object.keys(formState.errors).length
  const showSummary = formState.submitCount > 0 && errorCount > 0 && !generating
  const { sectionId, index, previous, next, openSection } = section
  const Fields = SECTION_COMPONENTS[sectionId]
  const isLast = !next

  // Move focus to the section when it changes (and on mount after a stage change).
  const sectionRef = useRef<HTMLDivElement>(null)
  const firstSection = useRef<string>(focusHeading ? '' : sectionId)
  useEffect(() => {
    if (sectionId === firstSection.current) return
    firstSection.current = ''
    sectionRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [sectionId])

  async function goNext() {
    const current = BRIEF_SECTIONS[index]
    if (!current || !next) return
    const valid = await trigger(current.fields, { shouldFocus: true })
    if (valid) openSection(next.id)
  }

  return (
    <form
      onSubmit={(event) => {
        // Enter in a field means "Next" until the last section.
        if (isLast) return void onSubmit(event)
        event.preventDefault()
        void goNext()
      }}
      noValidate
      aria-label="Ad brief"
      className="relative max-md:flex max-md:min-h-[calc(100dvh-11.25rem)] max-md:flex-col"
    >
      <div className="absolute end-0 top-0">{actions}</div>

      <div ref={sectionRef} tabIndex={-1} className="rounded-xl outline-none max-md:pb-8">
        <fieldset disabled={generating} className="min-w-0">
          <legend className="sr-only">{BRIEF_SECTIONS[index]?.label}</legend>
          <Fields />
        </fieldset>
      </div>

      {showSummary || (error && !generating) || generating ? (
        <div className="mt-6 space-y-4">
          {showSummary ? (
            <p role="alert" className="text-sm font-medium text-destructive dark:text-red-400">
              Please fix the{' '}
              {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`}. Steps
              with errors are marked in the sidebar.
            </p>
          ) : null}
          {error && !generating ? (
            <ApiErrorAlert
              title="Couldn't generate ad copies"
              error={error}
              messages={unmatchedErrors}
              onRetry={() => void onSubmit()}
            />
          ) : null}
          {generating ? <OperationProgress operation="generate" /> : null}
        </div>
      ) : null}

      <div className="sticky bottom-0 z-20 -mx-4 mt-10 border-t bg-background max-md:mt-auto px-4 py-4 sm:mx-0 sm:px-0">
        <div className="flex items-center justify-between gap-3">
          {previous ? (
            <Button
              type="button"
              variant="ghost"
              className="-ms-3"
              disabled={generating}
              onClick={(event) => {
                event.preventDefault()
                openSection(previous.id)
              }}
            >
              <ArrowLeftIcon aria-hidden="true" />
              Back
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">Draft saved automatically</span>
          )}
          {isLast ? (
            <Button type="submit" size="lg" disabled={generating}>
              <WandSparklesIcon aria-hidden="true" />
              Generate ad copies
            </Button>
          ) : (
            <Button
              type="button"
              size="lg"
              disabled={generating}
              onClick={(event) => {
                event.preventDefault()
                void goNext()
              }}
            >
              Next: {next.label}
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}
