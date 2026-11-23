import { useState } from 'react'
import type { useAdStudioPage } from '../hooks/useAdStudioPage'
import { BriefStage } from './brief/BriefStage'
import { CopiesStage } from './copies/CopiesStage'
import { LiveStage } from './live/LiveStage'
import { PublishedStage } from './published/PublishedStage'
import { StudioActionsMenu } from './StudioActionsMenu'
import { StudioStepper } from './StudioStepper'

type Page = ReturnType<typeof useAdStudioPage>

/** Renders the panel for the current stage; focuses its heading after a stage change. */
export function StagePanel({ page }: { page: Page }) {
  const { studio } = page
  const stage = studio.state.stage

  // Only move focus after the user moves between stages, not on first load.
  const [lastStage, setLastStage] = useState(stage)
  const [stageChanged, setStageChanged] = useState(false)
  if (stage !== lastStage) {
    setLastStage(stage)
    setStageChanged(true)
  }

  const actions = (
    <StudioActionsMenu
      stage={stage}
      onLoadExample={page.loadExample}
      onDiscard={page.discard}
      disabled={page.busy}
    />
  )

  if (stage === 'brief') {
    return (
      <BriefStage
        section={page.section}
        onSubmit={page.submitBrief}
        error={studio.errors.generate}
        unmatchedErrors={page.unmatchedBriefErrors}
        focusHeading={stageChanged}
        actions={actions}
      />
    )
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <StudioStepper stage={stage} />
        </div>
        {stage !== 'live' ? <div className="shrink-0">{actions}</div> : null}
      </div>
      {stage === 'copies' ? (
        <CopiesStage studio={studio} onEditBrief={page.editBrief} focusHeading={stageChanged} />
      ) : stage === 'published' ? (
        <PublishedStage studio={studio} focusHeading={stageChanged} />
      ) : (
        <LiveStage studio={studio} onStartOver={page.discard} focusHeading={stageChanged} />
      )}
    </div>
  )
}
