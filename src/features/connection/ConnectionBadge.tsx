import { ChevronDownIcon, CircleAlertIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { env } from '@/lib/env'
import { ConnectionPopover } from './ConnectionPopover'
import { metaConnection } from './metaConnection'
import { PageAvatar } from './PageAvatar'

/** Top-bar pill showing the connected Page; opens the details popover. */
export function ConnectionBadge() {
  if (!metaConnection) {
    return (
      <Badge variant="warning">
        <CircleAlertIcon aria-hidden="true" />
        Meta not configured
      </Badge>
    )
  }

  return (
    <ConnectionPopover connection={metaConnection}>
      <button
        type="button"
        aria-label={`Connected Facebook Page: ${metaConnection.pageName}. Show details`}
        className="flex h-9 items-center gap-2 rounded-md py-1 ps-1.5 pe-2 text-sm transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <span className="relative">
          <PageAvatar
            name={metaConnection.pageName}
            {...(metaConnection.pictureUrl ? { src: metaConnection.pictureUrl } : {})}
            className="size-6 text-[0.625rem]"
          />
          <span
            aria-hidden="true"
            className={`absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-background ${env.useMocks ? 'bg-info-soft-foreground' : 'bg-success'}`}
          />
        </span>
        <span className="hidden max-w-[10rem] truncate sm:inline">
          {env.useMocks ? `Preview · ${metaConnection.pageName}` : metaConnection.pageName}
        </span>
        <ChevronDownIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
      </button>
    </ConnectionPopover>
  )
}
