import type { ReactNode } from 'react'
import { CopyButton } from '@/components/shared/CopyButton'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { MetaConnection } from '@/types/connection'
import { PageAvatar } from './PageAvatar'

interface ConnectionPopoverProps {
  connection: MetaConnection
  /** The element that opens the popover (rendered via `asChild`). */
  children: ReactNode
  side?: 'top' | 'bottom' | 'right'
  align?: 'start' | 'center' | 'end'
}

/** Connected Page and ad account details, with copyable IDs (nothing truncated). */
export function ConnectionPopover({
  connection,
  children,
  side = 'bottom',
  align = 'end',
}: ConnectionPopoverProps) {
  const rows = [
    { label: 'Page ID', value: connection.pageId },
    { label: 'Ad account', value: connection.adAccountId },
  ]

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent side={side} align={align} className="w-80 p-0">
        <div className="flex items-center gap-3 border-b p-4">
          <PageAvatar
            name={connection.pageName}
            {...(connection.pictureUrl ? { src: connection.pictureUrl } : {})}
            className="size-10 text-sm"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{connection.pageName}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Facebook Page · Connected
            </p>
          </div>
        </div>
        <dl className="space-y-1 p-2">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2 rounded-md py-1 ps-2">
              <dt className="w-24 shrink-0 text-xs text-muted-foreground">{label}</dt>
              <dd className="min-w-0 flex-1 font-mono text-xs break-all">{value}</dd>
              <CopyButton value={value} label={label} />
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-md py-2 ps-2">
            <dt className="w-24 shrink-0 text-xs text-muted-foreground">Currency</dt>
            <dd className="text-xs font-medium">{connection.currency}</dd>
          </div>
        </dl>
        <p className="border-t px-4 py-3 text-xs text-muted-foreground">
          Configured on the server. Ads are published to this Page and ad account.
        </p>
      </PopoverContent>
    </Popover>
  )
}
