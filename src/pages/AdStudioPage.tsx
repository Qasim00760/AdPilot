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
      <div className="flex flex-1 flex-col">
        <div className="px-4 pt-5 sm:px-6 xl:hidden">
          <MobileViewToggle value={mobileView} onChange={page.setMobileView} />
        </div>

        <div className="grid flex-1 content-start xl:content-stretch xl:grid-cols-[minmax(0,1fr)_26rem] 2xl:grid-cols-[minmax(0,1fr)_32rem]">
          <div
            className={cn(
              'mx-auto w-full max-w-[42rem] min-w-0 px-4 pt-6 sm:px-6 xl:px-10 xl:pt-10',
              mobileView === 'preview' && 'hidden xl:block',
            )}
          >
            <StagePanel page={page} />
          </div>
          <aside
            aria-label="Ad preview"
            className={cn(
              'mx-auto w-full max-w-md px-4 pt-6 pb-10 sm:px-6 xl:mx-0 xl:max-w-none xl:border-l xl:bg-canvas xl:p-0',
              mobileView === 'edit' && 'hidden xl:block',
            )}
          >
            <div className="xl:sticky xl:top-14 xl:max-h-[calc(100dvh-3.5rem)] xl:overflow-y-auto xl:px-8 xl:py-8">
              <AdPreviewPanel
                content={previewContent}
                state={studio.state}
                onSelectVariation={studio.selectVariation}
              />
            </div>
          </aside>
        </div>
      </div>
    </Form>
  )
}
