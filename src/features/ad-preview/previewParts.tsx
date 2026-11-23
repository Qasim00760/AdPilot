import { ImageIcon, VideoIcon } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import type { MediaType } from '@/types/brief'

/** Content shared by every placement preview. Empty strings render as skeleton lines. */
export interface AdPreviewContent {
  pageName: string
  /** Page profile picture; initials are shown without it. */
  pageAvatarUrl?: string
  primaryText: string
  headline: string
  description?: string
  ctaLabel: string
  mediaUrl?: string
  mediaType: MediaType
  /** Text above the headline in the link strip, e.g. `EXAMPLE.COM` or `WhatsApp`. */
  linkCaption?: string
  /** Show the WhatsApp icon on the CTA. */
  isWhatsApp?: boolean
}

/** Grey bars standing in for text that hasn't been written yet. */
export function TextSkeleton({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('block space-y-2', className)}>
      {lines.map((width, i) => (
        <span key={i} className={cn('block h-2.5 rounded-full bg-foreground/10', width)} />
      ))}
    </span>
  )
}

const TRUNCATE_AT = 125

/** Primary text with Facebook-style "See more" truncation; RTL detected automatically. */
export function ExpandableText({
  text,
  prefix,
  className,
}: {
  text: string
  /** Bold lead-in (Instagram shows the account name before the caption). */
  prefix?: string
  className?: string
}) {
  const [expanded, setExpanded] = useState(false)
  const needsTruncation = text.length > TRUNCATE_AT
  const shown = needsTruncation && !expanded ? `${text.slice(0, TRUNCATE_AT).trimEnd()}…` : text

  return (
    <p dir="auto" className={cn('whitespace-pre-line', className)}>
      {prefix ? <span className="me-1 font-semibold">{prefix}</span> : null}
      {shown}
      {needsTruncation ? (
        <>
          {' '}
          <button
            type="button"
            className="rounded-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none"
            onClick={() => {
              setExpanded((value) => !value)
            }}
            aria-expanded={expanded}
          >
            {expanded ? 'See less' : 'See more'}
          </button>
        </>
      ) : null}
    </p>
  )
}

/** Image/video with a polished placeholder when missing or broken. */
export function PreviewMedia({
  src,
  type,
  aspect,
}: {
  src: string | undefined
  type: MediaType
  aspect: 'square' | 'portrait'
}) {
  const [failed, setFailed] = useState(false)
  const aspectClass = aspect === 'square' ? 'aspect-square' : 'aspect-[4/5]'
  const article = type === 'video' ? 'a video' : 'an image'

  if (!src || failed) {
    const Icon = type === 'video' ? VideoIcon : ImageIcon
    return (
      <div
        className={cn(
          'flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 text-muted-foreground dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-800',
          aspectClass,
        )}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-card shadow-card ring-1 ring-border">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <p className="px-8 text-center text-[0.8125rem] font-medium">
          {src ? `This ${type} URL couldn't be loaded` : `Add ${article} URL to preview`}
        </p>
      </div>
    )
  }

  const onError = () => {
    setFailed(true)
  }

  if (type === 'video') {
    return (
      <video
        src={src}
        controls
        muted
        playsInline
        preload="metadata"
        aria-label="Ad video"
        className={cn('w-full bg-black object-contain', aspectClass)}
        onError={onError}
      />
    )
  }

  return (
    <img
      src={src}
      alt="Ad creative"
      className={cn('w-full bg-muted object-cover', aspectClass)}
      onError={onError}
    />
  )
}
