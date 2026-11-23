import { Link, useRouterState } from '@tanstack/react-router'
import { BriefSectionNav } from '@/features/ad-studio/components/BriefSectionNav'
import { cn } from '@/lib/cn'
import { NAV_ITEMS } from '../navigation'

interface NavLinksProps {
  /** Called after a link is followed (closes the mobile sheet). */
  onNavigate?: () => void
}

export function NavLinks({ onNavigate }: NavLinksProps) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div className="space-y-6">
      <ul className="flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={onNavigate}
              aria-current={pathname === to ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40',
                pathname === to
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground [&>svg]:text-primary'
                  : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <BriefSectionNav {...(onNavigate ? { onNavigate } : {})} />
    </div>
  )
}
