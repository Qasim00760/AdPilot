import { useEffect, useState } from 'react'
import { ClientOnly, createFileRoute } from '@tanstack/react-router'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/shared/ThemeProvider'
import { PageSkeleton } from '@/components/shared/PageSkeleton'
import { AppLayout } from '@/app/layouts/AppLayout'
import { AdStudioPage } from '@/pages/AdStudioPage'
import { env } from '@/lib/env'

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>) =>
    typeof search['section'] === 'string' ? { section: search['section'] } : {},
  head: () => ({
    meta: [
      { title: 'AdPilot | Create Facebook Ad Campaigns' },
      {
        name: 'description',
        content: 'Shape a campaign brief, refine ad copy, and prepare a paused Meta campaign for review.',
      },
      { property: 'og:title', content: 'AdPilot | Create Facebook Ad Campaigns' },
      {
        property: 'og:description',
        content: 'A guided workspace for building ad creative and safely reviewing Meta campaigns.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  component: Index,
})

function Index() {
  const [mocksReady, setMocksReady] = useState(!env.useMocks)

  useEffect(() => {
    if (!env.useMocks) return
    let cancelled = false
    void import('@/mocks/browser')
      .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass', quiet: true }))
      .then(() => {
        if (!cancelled) setMocksReady(true)
      })
      .catch(() => {
        if (!cancelled) setMocksReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={300}>
        <ClientOnly fallback={<PageSkeleton />}>
          {mocksReady ? (
            <>
              <AppLayout>
                <AdStudioPage />
              </AppLayout>
              <Toaster />
            </>
          ) : (
            <PageSkeleton />
          )}
        </ClientOnly>
      </TooltipProvider>
    </ThemeProvider>
  )
}
