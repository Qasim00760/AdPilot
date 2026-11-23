import { EyeIcon, PenLineIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { MobileView } from '../../hooks/useAdStudioPage'

const OPTIONS = [
  { value: 'edit', label: 'Edit', icon: PenLineIcon },
  { value: 'preview', label: 'Preview', icon: EyeIcon },
] as const

/** Switches between the editor and the ad preview below the xl breakpoint. */
export function MobileViewToggle({
  value,
  onChange,
}: {
  value: MobileView
  onChange: (value: MobileView) => void
}) {
  return (
    <div
      role="group"
      aria-label="Show editor or preview"
      className="mx-auto grid w-full max-w-2xl grid-cols-2 rounded-lg border bg-muted p-1 xl:hidden"
    >
      {OPTIONS.map(({ value: option, label, icon: Icon }) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => {
            onChange(option)
          }}
          className={cn(
            'flex items-center justify-center gap-2 rounded-md py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none',
            value === option
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  )
}
