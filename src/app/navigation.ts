import { WandSparklesIcon, type LucideIcon } from 'lucide-react'
import { routes } from '@/lib/routes'

export interface NavItem {
  label: string
  to: ReturnType<typeof routes.home>
  icon: LucideIcon
  /** Match the path exactly. */
  end?: boolean
}

/** Sidebar items. Campaigns and Settings slot in here when their pages return. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Create ad', to: routes.home(), icon: WandSparklesIcon, end: true },
]

/** Title shown in the top bar for the current path. */
export function pageTitle(pathname: string): string {
  return NAV_ITEMS.find((item) => item.to === pathname)?.label ?? 'Page not found'
}
