import { useSyncExternalStore } from 'react'
import type { BriefSectionId } from './briefSections'
import type { Stage } from './studioState'

/**
 * Tiny store that lets the page tell the app shell (top-bar stepper, sidebar) the
 * flow stage, whether brief sections can be opened, and each section's status.
 */
export interface BriefNavState {
  stage: Stage
  editable: boolean
  invalidSections: readonly BriefSectionId[]
  /** Sections whose fields currently pass validation. */
  completedSections: readonly BriefSectionId[]
}

let state: BriefNavState = {
  stage: 'brief',
  editable: true,
  invalidSections: [],
  completedSections: [],
}
const listeners = new Set<() => void>()

const sameList = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((id, i) => id === b[i])

export function setBriefNavState(next: BriefNavState): void {
  const same =
    next.stage === state.stage &&
    next.editable === state.editable &&
    sameList(next.invalidSections, state.invalidSections) &&
    sameList(next.completedSections, state.completedSections)
  if (same) return
  state = next
  listeners.forEach((listener) => {
    listener()
  })
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useBriefNavState(): BriefNavState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}

export type StepStatus = 'active' | 'completed' | 'error' | 'upcoming'

/** Screen-reader text for each step status. */
export const STEP_STATUS_TEXT: Record<StepStatus, string> = {
  active: 'current step',
  completed: 'completed',
  error: 'has errors',
  upcoming: 'not started',
}

/** One status per brief step, shared by the top-bar stepper and the sidebar. */
export function stepStatus(
  nav: BriefNavState,
  id: BriefSectionId,
  activeId: BriefSectionId | null,
): StepStatus {
  if (nav.stage !== 'brief') return 'completed'
  if (id === activeId) return 'active'
  if (nav.invalidSections.includes(id)) return 'error'
  if (nav.completedSections.includes(id)) return 'completed'
  return 'upcoming'
}
