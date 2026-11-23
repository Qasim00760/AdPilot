import { CheckIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { STAGES, type Stage } from '../model/studioState'

const STAGE_LABELS: Record<Stage, string> = {
  brief: 'Brief',
  copies: 'Ad copies',
  published: 'Paused draft',
  live: 'Live',
}

export function StudioStepper({ stage }: { stage: Stage }) {
  const currentIndex = STAGES.indexOf(stage)

  return (
    <nav aria-label="Progress">
      <ol className="flex items-center gap-2">
        {STAGES.map((step, index) => {
          const done = index < currentIndex || stage === 'live'
          const current = index === currentIndex
          return (
            <li key={step} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex items-center gap-2" aria-current={current ? 'step' : undefined}>
                <span
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.625rem] font-semibold tabular-nums',
                    done && 'border-transparent bg-accent text-accent-foreground',
                    current && !done && 'border-primary bg-primary text-primary-foreground',
                    !done && !current && 'text-muted-foreground',
                  )}
                >
                  {done ? <CheckIcon className="size-3" strokeWidth={2.75} aria-hidden="true" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-[0.8125rem] whitespace-nowrap',
                    current ? 'font-medium text-foreground' : 'hidden text-muted-foreground sm:inline',
                  )}
                >
                  {STAGE_LABELS[step]}
                  <span className="sr-only">
                    {done ? ' (completed)' : current ? ' (current)' : ''}
                  </span>
                </span>
              </div>
              {index < STAGES.length - 1 ? (
                <div
                  aria-hidden="true"
                  className={cn(
                    'h-px flex-1',
                    index < currentIndex ? 'bg-primary/40' : 'bg-border',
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
