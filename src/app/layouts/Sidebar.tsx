import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/shared/Logo'
import { ConnectionCard } from '@/features/connection/ConnectionCard'
import { routes } from '@/lib/routes'
import { NavLinks } from './NavLinks'

/** Desktop sidebar (md and up). Mobile uses <MobileNav />. */
export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex h-14 items-center px-4">
        <Link
          to={routes.home()}
          className="rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
        >
          <Logo />
        </Link>
      </div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto px-2.5 py-3">
        <NavLinks />
      </nav>
      <div className="border-t border-sidebar-border p-2.5">
        <ConnectionCard />
      </div>
    </aside>
  )
}
