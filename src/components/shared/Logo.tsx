import { APP_NAME, BRAND_LOGO_SRC } from '@/lib/config'
import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5 text-[0.9375rem] font-semibold tracking-tight', className)}>
      <img src={BRAND_LOGO_SRC} alt="" className="size-6 shrink-0 rounded-md" />
      <span>{APP_NAME}</span>
    </span>
  )
}
