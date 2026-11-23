import { Suspense, type ReactNode } from 'react'
import { PageSkeleton } from '@/components/shared/PageSkeleton'
import { SkipLink } from './SkipLink'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export const MAIN_CONTENT_ID = 'main-content'

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <SkipLink targetId={MAIN_CONTENT_ID} />
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main
          id={MAIN_CONTENT_ID}
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 outline-none sm:px-6 lg:px-8 lg:pt-8"
        >
          <Suspense fallback={<PageSkeleton />}>
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
