import { CheckIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { StepStatus } from '../../model/briefNavStore'

const STATUS_CLASSES: Record<StepStatus, string> = {
  active: 'border-primary bg-primary text-primary-foreground',
  completed: 'border-transparent bg-accent text-accent-foreground',
  error: 'border-transparent bg-danger-soft text-danger-soft-foreground',
  upcoming: 'border-border bg-transparent text-muted-foreground',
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
        'flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.625rem] font-semibold tabular-nums transition-colors duration-150',
        STATUS_CLASSES[status],
        className,
      )}
    >
      {status === 'completed' ? (
        <CheckIcon className="size-3" strokeWidth={2.75} />
      ) : status === 'error' ? (
        '!'
      ) : (
        number
      )}
    </span>
  )
}
