import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/cn'
import { STEP_STATUS_TEXT } from '../../model/briefNavStore'
import { StepMarker } from './StepMarker'
import { useBriefSteps } from './useBriefSteps'

/**
 * Horizontal 6-step progress for the brief. Labels show on wide screens; on
 * narrower ones only the current step is labelled.
 */
export function TopbarStepper({
  className,
  compact = false,
}: {
  className?: string
  /** Phone layout: no connectors, steps spread across the width. */
  compact?: boolean
}) {
  const { steps, editable, onStudio } = useBriefSteps()
  if (!onStudio) return null

  return (
    <nav aria-label="Brief progress" className={className}>
      <ol className={cn('flex items-center gap-1', compact && 'justify-between')}>
        {steps.map((step, index) => {
          const active = step.status === 'active'
          const content = (
            <>
              <StepMarker status={step.status} number={step.number} />
              <span
                className={cn(
                  'truncate text-[0.8125rem]',
                  active ? 'font-medium text-foreground md:max-lg:sr-only' : 'hidden text-muted-foreground min-[1400px]:inline',
                  step.status === 'error' && 'text-destructive',
                )}
              >
                {step.shortLabel}
              </span>
              <span className="sr-only">, {STEP_STATUS_TEXT[step.status]}</span>
            </>
          )
          return (
            <li key={step.id} className="flex min-w-0 items-center gap-1">
              {editable ? (
                <Link
                  to="/"
                  search={{ section: step.id }}
                  aria-current={active ? 'step' : undefined}
                  className="flex min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/40"
                >
                  {content}
                </Link>
              ) : (
                <span className="flex min-w-0 items-center gap-1.5 px-1.5 py-1">{content}</span>
              )}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-px w-2.5 shrink-0 bg-border lg:w-3',
                    compact && 'hidden',
                  )}
                />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
