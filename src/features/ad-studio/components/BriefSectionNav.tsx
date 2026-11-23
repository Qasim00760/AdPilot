import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/cn'
import { STEP_STATUS_TEXT } from '../model/briefNavStore'
import { StepMarker } from './steps/StepMarker'
import { useBriefSteps } from './steps/useBriefSteps'

interface BriefSectionNavProps {
  /** Called after a link is followed (closes the mobile sheet). */
  onNavigate?: () => void
}

/** Sidebar list of brief steps with active / completed / error / upcoming states. */
export function BriefSectionNav({ onNavigate }: BriefSectionNavProps) {
  const { steps, editable } = useBriefSteps()

  return (
    <div className="space-y-1.5">
      <p
        id="brief-steps-heading"
        className="px-2.5 text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase"
      >
        Brief steps
      </p>
      <ol aria-labelledby="brief-steps-heading" className="relative flex flex-col gap-0.5">
        {steps.map((step) => {
          const active = step.status === 'active'
          const content = (
            <>
              <StepMarker
                status={step.status}
                number={step.number}
                className="size-5 text-[0.625rem]"
              />
              <span className="truncate">{step.label}</span>
              <span className="sr-only">, {STEP_STATUS_TEXT[step.status]}</span>
            </>
          )
          const itemClasses =
            'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[0.8125rem] font-medium transition-colors duration-150'

          return (
            <li key={step.id}>
              {editable ? (
                <Link
                  to="/"
                  search={{ section: step.id }}
                  onClick={onNavigate}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    itemClasses,
                    'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40',
                    active
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-foreground/75 hover:bg-muted hover:text-foreground',
                    step.status === 'error' && !active && 'text-destructive',
                  )}
                >
                  {content}
                </Link>
              ) : (
                <span aria-disabled="true" className={cn(itemClasses, 'text-muted-foreground')}>
                  {content}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      {!editable ? (
        <p className="px-2.5 pt-1 text-xs leading-snug text-muted-foreground">
          Brief is locked while generating or once copies exist. Use “Edit brief” to change it.
        </p>
      ) : null}
    </div>
  )
}
