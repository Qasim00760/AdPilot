import type { StudioOperation } from '../hooks/useAdStudio'

/**
 * Messages shown while a (non-streaming) request runs. They advance on a timer
 * and stop at the last one; they describe what the backend does, not live progress.
 */
export const PROGRESS_MESSAGES: Record<
  StudioOperation,
  { title: string; steps: readonly string[]; hint: string }
> = {
  generate: {
    title: 'Writing your ad copies',
    steps: [
      'Validating brief…',
      'Understanding your business and offer…',
      'Writing headlines…',
      'Writing primary texts…',
      'Writing descriptions…',
      'Finalizing variations…',
    ],
    hint: 'This usually takes under a minute.',
  },
  publish: {
    title: 'Saving to Meta as a paused draft',
    steps: [
      'Validating brief…',
      'Creating campaign…',
      'Creating ad set…',
      'Uploading image…',
      'Building creative…',
      'Saving everything as PAUSED…',
    ],
    hint: 'Nothing is spent while the campaign is paused.',
  },
  activate: {
    title: 'Activating your campaign',
    steps: ['Confirming approval…', 'Setting campaign to ACTIVE…', 'Checking status…'],
    hint: 'Please keep this tab open.',
  },
}

export const PROGRESS_STEP_MS = 1800
