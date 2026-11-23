import { CirclePauseIcon, ExternalLinkIcon, ZapIcon } from 'lucide-react'
import { useState } from 'react'
import { ApiErrorAlert } from '@/components/shared/ApiErrorAlert'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card'
import { formatDateTime, formatPkr } from '@/lib/format'
import type { AdStudio } from '../../hooks/useAdStudio'
import { OperationProgress } from '../OperationProgress'
import { StageHeading } from '../StageHeading'
import { CampaignFacts } from './CampaignFacts'
import { MetaIdList } from './MetaIdList'

interface PublishedStageProps {
  studio: AdStudio
  focusHeading: boolean
}

export function PublishedStage({ studio, focusHeading }: PublishedStageProps) {
  const { state, operation, errors } = studio
  const [confirmOpen, setConfirmOpen] = useState(false)
  const { metaRecord, publishDraft } = state
  if (!metaRecord || !publishDraft) return null

  return (
    <Card className="border-0 bg-transparent">
      <CardHeader className="px-0 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <StageHeading focusOnMount={focusHeading}>Saved as a paused draft</StageHeading>
          <Badge variant="warning">
            <CirclePauseIcon aria-hidden="true" />
            {metaRecord.overallStatus}
          </Badge>
        </div>
        <CardDescription>
          Your campaign, ad set and creative now exist in Meta. Review them, then approve to go
          live.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-0 space-y-6">
        <Alert variant="warning">
          <CirclePauseIcon aria-hidden="true" />
          <AlertTitle>Not running yet</AlertTitle>
          <AlertDescription>
            Nothing is being delivered and no money is being spent while the campaign is paused.
          </AlertDescription>
        </Alert>

        <section aria-labelledby="facts-heading" className="space-y-3">
          <h3 id="facts-heading" className="text-sm font-medium">
            Campaign details
          </h3>
          <CampaignFacts draft={publishDraft} variationCount={state.variations.length} />
        </section>

        <section aria-labelledby="ids-heading" className="space-y-3">
          <h3 id="ids-heading" className="text-sm font-medium">
            Meta IDs
          </h3>
          <MetaIdList record={metaRecord} />
        </section>

        {errors.activate && !operation ? (
          <ApiErrorAlert
            title="Couldn't activate the campaign"
            error={errors.activate}
            onRetry={() => {
              setConfirmOpen(true)
            }}
          />
        ) : null}
        {operation === 'activate' ? <OperationProgress operation="activate" /> : null}
      </CardContent>

      {operation ? null : (
        <CardFooter className="border-t bg-background px-0 py-4 sm:sticky sm:bottom-0 sm:z-20 flex-col-reverse gap-2 sm:flex-row sm:justify-between">
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <a href={metaRecord.adsManagerUrl} target="_blank" rel="noreferrer">
              <ExternalLinkIcon aria-hidden="true" />
              View in Ads Manager
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
          <Button
            className="w-full sm:w-auto"
            onClick={() => {
              setConfirmOpen(true)
            }}
          >
            <ZapIcon aria-hidden="true" />
            Approve & go live
          </Button>
        </CardFooter>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Approve and go live?"
        description="This sets your campaign to ACTIVE in Meta. It will start spending real money from your ad account."
        confirmLabel={`Go live at ${formatPkr(publishDraft.dailyBudget)}/day`}
        onConfirm={studio.approve}
      >
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg bg-muted p-4 text-sm">
          <dt className="text-muted-foreground">Daily budget</dt>
          <dd className="font-semibold">{formatPkr(publishDraft.dailyBudget)} per day</dd>
          <dt className="text-muted-foreground">Start date</dt>
          <dd className="font-semibold">{formatDateTime(publishDraft.startDate)}</dd>
          <dt className="text-muted-foreground">Campaign ID</dt>
          <dd className="truncate font-mono">{metaRecord.campaignId}</dd>
        </dl>
      </ConfirmDialog>
    </Card>
  )
}
