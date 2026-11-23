import { LoaderCircleIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { StudioOperation } from '../hooks/useAdStudio'
import { PROGRESS_MESSAGES, PROGRESS_STEP_MS } from '../model/progressMessages'

const TICK_MS = 500

/** Step-by-step status messages for a running request. Mount it only while pending. */
export function OperationProgress({ operation }: { operation: StudioOperation }) {
  const { title, steps, hint } = PROGRESS_MESSAGES[operation]
  const [startedAt] = useState(Date.now)
  const [now, setNow] = useState(startedAt)

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(Date.now())
    }, TICK_MS)
    return () => {
      window.clearInterval(id)
    }
  }, [])

  const elapsedMs = now - startedAt
  const index = Math.min(Math.floor(elapsedMs / PROGRESS_STEP_MS), steps.length - 1)

  return (
    <div className="space-y-3 rounded-lg border bg-muted/50 p-4">
      <div className="flex items-start gap-3">
        <LoaderCircleIcon
          className="mt-0.5 size-5 shrink-0 animate-spin text-primary"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-semibold">{title}</p>
          <p role="status" className="text-sm text-muted-foreground">
            {steps[index]}
          </p>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums" aria-hidden="true">
          {Math.floor(elapsedMs / 1000)}s
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
        <div className="h-full w-1/3 animate-indeterminate rounded-full bg-primary" />
      </div>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </div>
  )
}
