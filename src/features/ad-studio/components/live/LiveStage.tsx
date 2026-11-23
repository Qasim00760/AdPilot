import { CheckIcon, ExternalLinkIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { formatDateTime } from '@/lib/format'
import type { AdStudio } from '../../hooks/useAdStudio'
import { CampaignFacts } from '../published/CampaignFacts'
import { MetaIdList } from '../published/MetaIdList'
import { StageHeading } from '../StageHeading'

interface LiveStageProps {
  studio: AdStudio
  onStartOver: () => void
  focusHeading: boolean
}

export function LiveStage({ studio, onStartOver, focusHeading }: LiveStageProps) {
  const { metaRecord, publishDraft, activatedAt, variations } = studio.state
  if (!metaRecord || !publishDraft) return null

  return (
    <Card className="border-0 bg-transparent">
      <CardHeader className="px-0 pt-2">
        <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-success-soft text-success-soft-foreground">
          <CheckIcon className="size-5" aria-hidden="true" />
        </span>
        <StageHeading focusOnMount={focusHeading}>Your campaign is live</StageHeading>
        <p className="max-w-md text-sm text-muted-foreground">
          {activatedAt ? `Activated ${formatDateTime(activatedAt)}. ` : null}
          Meta reviews new ads before delivery, which usually takes a few minutes to a few hours.
        </p>
      </CardHeader>

      <CardContent className="px-0 space-y-6">
        <CampaignFacts draft={publishDraft} variationCount={variations.length} />
        <MetaIdList record={metaRecord} />
      </CardContent>

      <CardFooter className="border-t bg-background px-0 py-4 sm:sticky sm:bottom-0 sm:z-20 flex-col gap-2 sm:flex-row-reverse sm:justify-start">
        <Button asChild className="w-full sm:w-auto">
          <a href={metaRecord.adsManagerUrl} target="_blank" rel="noreferrer">
            <ExternalLinkIcon aria-hidden="true" />
            Open in Ads Manager
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Button>
        <Button variant="outline" className="w-full sm:w-auto" onClick={onStartOver}>
          <PlusIcon aria-hidden="true" />
          Create another ad
        </Button>
      </CardFooter>
    </Card>
  )
}
