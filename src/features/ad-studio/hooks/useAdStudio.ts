import { useMutation } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  activateCampaign,
  generateAd,
  publishAd,
  toGenerateRequest,
  toPublishDraft,
} from '@/api/ads'
import { readStored, removeStored, writeStored } from '@/lib/storage'
import type { GenerateAdRequest, PublishAdDraft } from '@/types/ad-api'
import type { AdBrief } from '@/types/brief'
import {
  INITIAL_STUDIO_STATE,
  STUDIO_STORAGE_KEY,
  StudioStateSchema,
  type EditableVariation,
  type StudioState,
} from '../model/studioState'
import { combineVariations, hasErrors, validateVariation } from '../model/variations'

export type StudioOperation = 'generate' | 'publish' | 'activate'

/**
 * The ad flow state machine: brief → copies → published (PAUSED) → live.
 * State after the brief is persisted so a refresh keeps generated copy and Meta IDs.
 */
export function useAdStudio() {
  const [state, setState] = useState<StudioState>(
    () => readStored(STUDIO_STORAGE_KEY, StudioStateSchema) ?? INITIAL_STUDIO_STATE,
  )
  const [publishAttempted, setPublishAttempted] = useState(false)

  useEffect(() => {
    if (state === INITIAL_STUDIO_STATE) removeStored(STUDIO_STORAGE_KEY)
    else writeStored(STUDIO_STORAGE_KEY, state)
  }, [state])

  const generate = useMutation({
    mutationFn: (input: { generateRequest: GenerateAdRequest; publishDraft: PublishAdDraft }) =>
      generateAd(input.generateRequest),
    onSuccess: (data, { generateRequest, publishDraft }) => {
      setPublishAttempted(false)
      setState({
        ...INITIAL_STUDIO_STATE,
        stage: 'copies',
        generateRequest,
        publishDraft,
        variations: combineVariations(data),
        callToAction: data.callToAction,
      })
    },
  })

  const publish = useMutation({
    mutationFn: publishAd,
    onSuccess: ({ metaRecord, message }) => {
      setState((current) => ({ ...current, stage: 'published', metaRecord }))
      toast.success(message)
    },
  })

  const activate = useMutation({
    mutationFn: activateCampaign,
    onSuccess: ({ message, adsManagerUrl }) => {
      setState((current) => ({
        ...current,
        stage: 'live',
        activatedAt: new Date().toISOString(),
        metaRecord: current.metaRecord ? { ...current.metaRecord, adsManagerUrl } : null,
      }))
      toast.success(message)
    },
  })

  const operation: StudioOperation | null = generate.isPending
    ? 'generate'
    : publish.isPending
      ? 'publish'
      : activate.isPending
        ? 'activate'
        : null

  const generateFromBrief = useCallback(
    (brief: AdBrief) =>
      generate.mutateAsync({
        generateRequest: toGenerateRequest(brief),
        publishDraft: toPublishDraft(brief),
      }),
    [generate],
  )

  const regenerate = useCallback(() => {
    if (state.generateRequest && state.publishDraft) {
      generate.mutate({ generateRequest: state.generateRequest, publishDraft: state.publishDraft })
    }
  }, [generate, state.generateRequest, state.publishDraft])

  const updateVariation = useCallback((index: number, patch: Partial<EditableVariation>) => {
    setState((current) => ({
      ...current,
      variations: current.variations.map((variation, i) =>
        i === index ? { ...variation, ...patch } : variation,
      ),
    }))
  }, [])

  const selectVariation = useCallback((index: number) => {
    setState((current) => ({ ...current, activeVariation: index }))
  }, [])

  /** Validates every variation; on failure jumps to the first invalid one. */
  const publishDraft = useCallback(() => {
    setPublishAttempted(true)
    const firstInvalid = state.variations.findIndex((v) => hasErrors(validateVariation(v)))
    if (firstInvalid !== -1) {
      selectVariation(firstInvalid)
      return
    }
    if (!state.publishDraft || !state.callToAction) return
    publish.mutate({
      draft: state.publishDraft,
      variations: state.variations,
      callToAction: state.callToAction,
    })
  }, [publish, selectVariation, state.callToAction, state.publishDraft, state.variations])

  const approve = useCallback(() => {
    if (state.metaRecord) activate.mutate(state.metaRecord.campaignId)
  }, [activate, state.metaRecord])

  const reset = useCallback(() => {
    generate.reset()
    publish.reset()
    activate.reset()
    setPublishAttempted(false)
    setState(INITIAL_STUDIO_STATE)
  }, [activate, generate, publish])

  return {
    state,
    operation,
    publishAttempted,
    errors: { generate: generate.error, publish: publish.error, activate: activate.error },
    generateFromBrief,
    regenerate,
    updateVariation,
    selectVariation,
    publishDraft,
    approve,
    /** Back to the brief (drops generated copy) or start over after discard. */
    reset,
  }
}

export type AdStudio = ReturnType<typeof useAdStudio>
