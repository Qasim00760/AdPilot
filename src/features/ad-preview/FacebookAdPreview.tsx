import {
  EarthIcon,
  EllipsisIcon,
  MessageCircleIcon,
  MessageSquareIcon,
  Share2Icon,
  ThumbsUpIcon,
  XIcon,
} from 'lucide-react'
import { initials } from '@/lib/initials'
import { ExpandableText, PreviewMedia, TextSkeleton, type AdPreviewContent } from './previewParts'

/** A realistic Facebook News Feed ad (1:1 media, link strip with CTA). */
export function FacebookAdPreview({ content }: { content: AdPreviewContent }) {
  return (
    <article
      aria-label="Facebook feed ad preview"
      className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card"
    >
      <header className="flex items-start gap-2.5 px-4 pt-3.5 pb-2.5">
        {content.pageAvatarUrl ? (
          <img
            src={content.pageAvatarUrl}
            alt=""
            className="size-10 shrink-0 rounded-full object-cover ring-1 ring-border"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 text-sm font-semibold text-white dark:from-zinc-500 dark:to-zinc-700"
          >
            {initials(content.pageName, 'Ad')}
          </span>
        )}
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[0.9375rem] font-semibold">{content.pageName}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            Sponsored <span aria-hidden="true">·</span>
            <EarthIcon className="size-3" aria-label="Public" />
          </p>
        </div>
        <span aria-hidden="true" className="flex gap-3 pt-1 text-muted-foreground">
          <EllipsisIcon className="size-5" />
          <XIcon className="size-5" />
        </span>
      </header>

      <div className="px-4 pb-3 text-[0.9375rem] leading-snug">
        {content.primaryText ? (
          <ExpandableText key={content.primaryText} text={content.primaryText} />
        ) : (
          <TextSkeleton lines={['w-full', 'w-11/12', 'w-3/5']} className="py-1" />
        )}
      </div>

      <PreviewMedia
        key={`${content.mediaType}:${content.mediaUrl ?? ''}`}
        src={content.mediaUrl}
        type={content.mediaType}
        aspect="square"
      />

      <div className="flex items-center gap-3 border-t bg-muted/60 px-4 py-3">
        <div className="min-w-0 flex-1" dir="auto">
          <p className="truncate text-xs text-muted-foreground uppercase">
            {content.linkCaption ?? 'YOURWEBSITE.COM'}
          </p>
          {content.headline ? (
            <p className="mt-0.5 line-clamp-2 text-[0.9375rem] leading-snug font-semibold">
              {content.headline}
            </p>
          ) : (
            <TextSkeleton lines={['w-3/4']} className="py-1.5" />
          )}
          {content.description ? (
            <p className="truncate text-[0.8125rem] text-muted-foreground">{content.description}</p>
          ) : null}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border bg-card px-3.5 py-2 text-sm font-semibold shadow-xs">
          {content.isWhatsApp ? <MessageCircleIcon className="size-4" aria-hidden="true" /> : null}
          {content.ctaLabel}
        </span>
      </div>

      <div aria-hidden="true" className="px-4">
        <div className="flex items-center justify-between py-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="flex size-[18px] items-center justify-center rounded-full bg-zinc-500 text-white">
              <ThumbsUpIcon className="size-2.5 fill-current" />
            </span>
            128
          </span>
          <span>14 comments · 6 shares</span>
        </div>
        <div className="grid grid-cols-3 border-t py-1 text-[0.8125rem] font-medium text-muted-foreground">
          <span className="flex items-center justify-center gap-1.5 py-1.5">
            <ThumbsUpIcon className="size-4" /> Like
          </span>
          <span className="flex items-center justify-center gap-1.5 py-1.5">
            <MessageSquareIcon className="size-4" /> Comment
          </span>
          <span className="flex items-center justify-center gap-1.5 py-1.5">
            <Share2Icon className="size-4" /> Share
          </span>
        </div>
      </div>
    </article>
  )
}
