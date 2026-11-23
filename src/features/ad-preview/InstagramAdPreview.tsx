import {
  BookmarkIcon,
  ChevronRightIcon,
  EllipsisIcon,
  HeartIcon,
  MessageCircleIcon,
  SendIcon,
} from 'lucide-react'
import { initials } from '@/lib/initials'
import { ExpandableText, PreviewMedia, TextSkeleton, type AdPreviewContent } from './previewParts'

/** A realistic Instagram feed ad (4:5 media, CTA bar, caption). */
export function InstagramAdPreview({ content }: { content: AdPreviewContent }) {
  const handle = content.pageName.toLowerCase().replace(/\s+/g, '')

  return (
    <article
      aria-label="Instagram feed ad preview"
      className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card"
    >
      <header className="flex items-center gap-2.5 px-3 py-2.5">
        <span
          aria-hidden="true"
          className="rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[2px]"
        >
          {content.pageAvatarUrl ? (
            <img
              src={content.pageAvatarUrl}
              alt=""
              className="size-8 rounded-full border-2 border-card object-cover"
            />
          ) : (
            <span className="flex size-8 items-center justify-center rounded-full border-2 border-card bg-zinc-800 text-[0.6875rem] font-semibold text-white">
              {initials(content.pageName, 'Ad')}
            </span>
          )}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold">{handle}</p>
          <p className="text-xs text-muted-foreground">Sponsored</p>
        </div>
        <EllipsisIcon className="size-5 text-muted-foreground" aria-hidden="true" />
      </header>

      <PreviewMedia
        key={`${content.mediaType}:${content.mediaUrl ?? ''}`}
        src={content.mediaUrl}
        type={content.mediaType}
        aspect="portrait"
      />

      <div className="flex items-center justify-between border-b px-3 py-2.5 text-sm font-semibold">
        <span>{content.ctaLabel}</span>
        <ChevronRightIcon className="size-4" aria-hidden="true" />
      </div>

      <div aria-hidden="true" className="flex items-center gap-4 px-3 pt-2.5">
        <HeartIcon className="size-6" />
        <MessageCircleIcon className="size-6 -scale-x-100" />
        <SendIcon className="size-6" />
        <BookmarkIcon className="ms-auto size-6" />
      </div>

      <div className="space-y-1 px-3 pt-2 pb-3.5 text-sm leading-snug">
        <p className="text-sm font-semibold" aria-hidden="true">
          1,284 likes
        </p>
        {content.primaryText ? (
          <ExpandableText key={content.primaryText} text={content.primaryText} prefix={handle} />
        ) : (
          <TextSkeleton lines={['w-full', 'w-4/5']} className="py-1" />
        )}
      </div>
    </article>
  )
}
