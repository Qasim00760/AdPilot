import { Form } from '@/components/ui/form'
import { AdPreviewPanel } from '@/features/ad-studio/components/preview/AdPreviewPanel'
import { MobileViewToggle } from '@/features/ad-studio/components/preview/MobileViewToggle'
import { StagePanel } from '@/features/ad-studio/components/StagePanel'
import { useAdStudioPage } from '@/features/ad-studio/hooks/useAdStudioPage'
import { usePreviewContent } from '@/features/ad-studio/hooks/usePreviewContent'
import { cn } from '@/lib/cn'

export function AdStudioPage() {
  const page = useAdStudioPage()
  const { studio, form, mobileView } = page
  const previewContent = usePreviewContent(form.control, studio.state)

  return (
    <Form {...form}>
      <div className="space-y-6">
        <MobileViewToggle value={mobileView} onChange={page.setMobileView} />

        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,42rem)_minmax(0,26rem)] xl:justify-between">
          <div
            className={cn(
              'mx-auto w-full max-w-2xl min-w-0 xl:mx-0',
              mobileView === 'preview' && 'hidden xl:block',
            )}
          >
            <StagePanel page={page} />
          </div>
          <aside
            aria-label="Ad preview"
            className={cn(
              'mx-auto w-full max-w-md pb-10 xl:sticky xl:top-[5.5rem] xl:mx-0 xl:max-w-none',
              mobileView === 'edit' && 'hidden xl:block',
            )}
          >
            <AdPreviewPanel
              content={previewContent}
              state={studio.state}
              onSelectVariation={studio.selectVariation}
            />
          </aside>
        </div>
      </div>
    </Form>
  )
}
