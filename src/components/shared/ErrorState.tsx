import { RefreshCwIcon, TriangleAlertIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { getErrorMessage } from '@/api/errors'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'

interface ErrorStateProps {
  title?: string
  error?: unknown
  onRetry?: () => void
  /** Extra actions next to Retry, e.g. a link home. */
  children?: ReactNode
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  error,
  onRetry,
  children,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-12 text-center',
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-danger-soft">
        <TriangleAlertIcon className="size-6 text-danger-soft-foreground" aria-hidden="true" />
      </div>
      <div className="max-w-sm space-y-1">
        <h2 className="text-base font-semibold">{title}</h2>
        {error !== undefined ? (
          <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {onRetry ? (
          <Button variant="outline" onClick={onRetry}>
            <RefreshCwIcon aria-hidden="true" />
            Try again
          </Button>
        ) : null}
        {children}
      </div>
    </div>
  )
}
