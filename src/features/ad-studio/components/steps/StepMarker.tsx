import { CheckIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { StepStatus } from '../../model/briefNavStore'

const STATUS_CLASSES: Record<StepStatus, string> = {
  active: 'border-primary bg-primary text-primary-foreground shadow-[0_0_0_3px] shadow-primary/15',
  completed: 'border-foreground bg-foreground text-background',
  error: 'border-destructive bg-card text-destructive',
  upcoming: 'border-input/70 bg-card text-muted-foreground',
}

/** Numbered circle for a step: check when completed, "!" on errors. */
export function StepMarker({
  status,
  number,
  className,
}: {
  status: StepStatus
  number: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] font-semibold tabular-nums transition-colors duration-150',
        STATUS_CLASSES[status],
        className,
      )}
    >
      {status === 'completed' ? (
        <CheckIcon className="size-3.5" strokeWidth={3} />
      ) : status === 'error' ? (
        '!'
      ) : (
        number
      )}
    </span>
  )
}
