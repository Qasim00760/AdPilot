import { cn } from '@/lib/cn'
import { initials } from '@/lib/initials'

interface PageAvatarProps {
  name: string
  /** Profile picture; falls back to initials when missing. */
  src?: string
  className?: string
}

/** Round avatar for a Facebook Page. */
export function PageAvatar({ name, src, className }: PageAvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={cn('size-8 shrink-0 rounded-full object-cover ring-1 ring-border', className)}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 text-xs font-semibold text-white dark:from-zinc-500 dark:to-zinc-700',
        className,
      )}
    >
      {initials(name)}
    </span>
  )
}
