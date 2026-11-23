import { Skeleton } from '@/components/ui/skeleton'

/** Page placeholder while a lazy route or initial data loads. */
export function PageSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-[42rem] space-y-8 px-4 pt-10 sm:px-6 xl:px-10"
    >
      <div className="space-y-2">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="space-y-7">
        <Skeleton className="h-10" />
        <Skeleton className="h-28" />
        <Skeleton className="h-10" />
      </div>
    </div>
  )
}
