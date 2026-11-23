import { useRouterState } from '@tanstack/react-router'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { TopbarStepper } from '@/features/ad-studio/components/steps/TopbarStepper'
import { ConnectionBadge } from '@/features/connection/ConnectionBadge'
import { pageTitle } from '../navigation'
import { MobileNav } from './MobileNav'

export function Topbar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex h-14 items-center gap-3 px-4 sm:px-6">
        <MobileNav />
        <h1 className="shrink-0 text-sm font-semibold">
          {pageTitle(pathname)}
        </h1>
        <span aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />
        <TopbarStepper className="hidden min-w-0 md:block" />
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <ConnectionBadge />
          <ThemeToggle />
        </div>
      </div>
      <TopbarStepper compact className="px-3 pb-2.5 md:hidden" />
    </header>
  )
}
