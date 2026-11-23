import { CircleAlertIcon, RefreshCwIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { getErrorMessage, isApiError } from '@/api/errors'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

interface ApiErrorAlertProps {
  title: string
  error: unknown
  /** Extra messages to list (e.g. server errors that matched no form field). */
  messages?: string[]
  /** Also list field-level server errors (when the fields aren't on screen). */
  showFieldErrors?: boolean
  onRetry?: () => void
  /** Extra actions next to Retry. */
  children?: ReactNode
}

export function ApiErrorAlert({
  title,
  error,
  messages = [],
  showFieldErrors = false,
  onRetry,
  children,
}: ApiErrorAlertProps) {
  const details = [
    ...(isApiError(error) ? error.messages : []),
    ...messages,
    ...(showFieldErrors && isApiError(error)
      ? Object.entries(error.fieldErrors).map(([field, message]) => `${field}: ${message}`)
      : []),
  ]
  const canRetry = onRetry && !(isApiError(error) && error.code === 'VALIDATION_ERROR')

  return (
    <Alert variant="destructive" role="alert">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        <p>{getErrorMessage(error)}</p>
        {details.length > 0 ? (
          <ul className="list-disc space-y-0.5 ps-4">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
        {canRetry || children ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {canRetry ? (
              <Button size="sm" variant="outline" onClick={onRetry}>
                <RefreshCwIcon aria-hidden="true" />
                Try again
              </Button>
            ) : null}
            {children}
          </div>
        ) : null}
      </AlertDescription>
    </Alert>
  )
}
