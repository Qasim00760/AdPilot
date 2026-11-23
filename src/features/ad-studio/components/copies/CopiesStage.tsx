import { CircleAlertIcon, CirclePauseIcon, PencilIcon, RotateCcwIcon, SaveIcon } from 'lucide-react'
import { useState } from 'react'
import { ApiErrorAlert } from '@/components/shared/ApiErrorAlert'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ctaLabel } from '@/lib/options'
import type { AdStudio } from '../../hooks/useAdStudio'
import {
  hasErrors,
  validateVariation,
  VARIATION_LETTERS,
  variationLabel,
} from '../../model/variations'
import { OperationProgress } from '../OperationProgress'
import { StageHeading } from '../StageHeading'
import { VariationFields } from './VariationFields'

interface CopiesStageProps {
  studio: AdStudio
  onEditBrief: () => void
  focusHeading: boolean
}

type PendingConfirm = 'regenerate' | 'editBrief' | null

export function CopiesStage({ studio, onEditBrief, focusHeading }: CopiesStageProps) {
  const { state, operation, errors, publishAttempted } = studio
  const [confirm, setConfirm] = useState<PendingConfirm>(null)
  const busy = operation !== null

  return (
    <Card className="border-0 bg-transparent">
      <CardHeader className="px-0 pt-2">
        <StageHeading focusOnMount={focusHeading}>Ad copy variations</StageHeading>
        <CardDescription>
          Edit any text, then save. The preview shows the selected variation. Call to action:{' '}
          <strong className="text-foreground">{ctaLabel(state.callToAction ?? '')}</strong>
        </CardDescription>
      </CardHeader>

      <CardContent className="px-0 space-y-6">
        <Tabs
          value={String(state.activeVariation)}
          onValueChange={(value) => {
            studio.selectVariation(Number(value))
          }}
        >
          <TabsList>
            {state.variations.map((variation, index) => {
              const invalid = publishAttempted && hasErrors(validateVariation(variation))
              return (
                <TabsTrigger key={VARIATION_LETTERS[index]} value={String(index)}>
                  {variationLabel(index)}
                  {invalid ? (
                    <CircleAlertIcon className="text-destructive" aria-label="has errors" />
                  ) : null}
                </TabsTrigger>
              )
            })}
          </TabsList>
          {state.variations.map((variation, index) => (
            <TabsContent key={VARIATION_LETTERS[index]} value={String(index)} className="pt-3">
              <VariationFields
                variation={variation}
                onChange={(patch) => {
                  studio.updateVariation(index, patch)
                }}
                disabled={busy}
                showAllErrors={publishAttempted}
              />
            </TabsContent>
          ))}
        </Tabs>

        <Alert variant="info">
          <CirclePauseIcon aria-hidden="true" />
          <AlertTitle>Saved as PAUSED</AlertTitle>
          <AlertDescription>
            Saving creates the campaign, ad set and creative in your Meta ad account as paused.
            Nothing is spent until you approve it in the next step.
          </AlertDescription>
        </Alert>

        {errors.publish && !busy ? (
          <ApiErrorAlert
            title="Couldn't save to Meta"
            error={errors.publish}
            showFieldErrors
            onRetry={studio.publishDraft}
          />
        ) : null}
        {errors.generate && !busy ? (
          <ApiErrorAlert
            title="Couldn't regenerate copies"
            error={errors.generate}
            onRetry={studio.regenerate}
          />
        ) : null}
        {operation ? <OperationProgress operation={operation} /> : null}
      </CardContent>

      {!busy ? (
        <CardFooter className="border-t bg-background px-0 py-4 sm:sticky sm:bottom-0 sm:z-20 flex-col-reverse gap-2 sm:flex-row sm:justify-between">
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              variant="ghost"
              className="sm:-ms-3"
              onClick={() => {
                setConfirm('editBrief')
              }}
            >
              <PencilIcon aria-hidden="true" />
              Edit brief
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setConfirm('regenerate')
              }}
            >
              <RotateCcwIcon aria-hidden="true" />
              Regenerate
            </Button>
          </div>
          <Button onClick={studio.publishDraft} className="w-full sm:w-auto">
            <SaveIcon aria-hidden="true" />
            Save as paused draft on Meta
          </Button>
        </CardFooter>
      ) : null}

      <ConfirmDialog
        open={confirm === 'regenerate'}
        onOpenChange={(open) => {
          if (!open) setConfirm(null)
        }}
        title="Regenerate ad copies?"
        description="New copies will replace the current ones, including any edits you made."
        confirmLabel="Regenerate"
        onConfirm={studio.regenerate}
      />
      <ConfirmDialog
        open={confirm === 'editBrief'}
        onOpenChange={(open) => {
          if (!open) setConfirm(null)
        }}
        title="Go back to the brief?"
        description="Your brief is kept, but these copies and your edits will be discarded. You can generate new ones afterwards."
        confirmLabel="Edit brief"
        tone="destructive"
        onConfirm={onEditBrief}
      />
    </Card>
  )
}
