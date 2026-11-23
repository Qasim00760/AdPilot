import { ChevronsUpDownIcon } from 'lucide-react'
import { env } from '@/lib/env'
import { ConnectionPopover } from './ConnectionPopover'
import { metaConnection } from './metaConnection'
import { PageAvatar } from './PageAvatar'

/** Compact sidebar card for the connected Page; IDs live in the popover. */
export function ConnectionCard() {
  if (!metaConnection) {
    return (
      <p className="rounded-lg border border-dashed p-3 text-xs text-muted-foreground">
        No Meta Page configured. Set the VITE_META_* variables.
      </p>
    )
  }

  return (
    <ConnectionPopover connection={metaConnection} side="right" align="end">
      <button
        type="button"
        aria-label={`Connected Facebook Page: ${metaConnection.pageName}. Show details`}
        className="flex w-full items-center gap-2.5 rounded-lg border bg-card p-2 text-left shadow-card transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <PageAvatar
          name={metaConnection.pageName}
          {...(metaConnection.pictureUrl ? { src: metaConnection.pictureUrl } : {})}
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{metaConnection.pageName}</span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className={`size-1.5 rounded-full ${env.useMocks ? 'bg-info-soft-foreground' : 'bg-success'}`}
              aria-hidden="true"
            />
            {env.useMocks ? 'Preview' : 'Connected'} · {metaConnection.currency}
          </span>
        </span>
        <ChevronsUpDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
      </button>
    </ConnectionPopover>
  )
}
