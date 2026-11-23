import type { AdPreviewData } from '@/types/ad-api'
import type { EditableVariation } from './studioState'

export const MAX_VARIATIONS = 3
export const VARIATION_LETTERS = ['A', 'B', 'C'] as const

export function variationLabel(index: number): string {
  return `Variation ${VARIATION_LETTERS[index] ?? String(index + 1)}`
}

/** Field limits: `recommended` drives the counter colour, `max` blocks saving. */
export const COPY_LIMITS = {
  headline: { recommended: 40, max: 255 },
  primaryText: { recommended: 125, max: 2200 },
  description: { recommended: 30, max: 255 },
} as const satisfies Record<keyof EditableVariation, { recommended: number; max: number }>

/**
 * Zips the parallel arrays from /generate-ad into up to three variations.
 * Shorter arrays fall back to their first item so every variation is complete.
 */
export function combineVariations(data: AdPreviewData): EditableVariation[] {
  const count = Math.min(
    MAX_VARIATIONS,
    Math.max(data.headlines.length, data.primaryTexts.length, 1),
  )
  return Array.from({ length: count }, (_, index) => ({
    headline: data.headlines[index] ?? data.headlines[0] ?? '',
    primaryText: data.primaryTexts[index] ?? data.primaryTexts[0] ?? '',
    description: data.descriptions[index] ?? data.descriptions[0] ?? '',
  }))
}

export type VariationErrors = Partial<Record<keyof EditableVariation, string>>

export function validateVariation(variation: EditableVariation): VariationErrors {
  const errors: VariationErrors = {}
  if (!variation.headline.trim()) errors.headline = 'Enter a headline'
  else if (variation.headline.length > COPY_LIMITS.headline.max)
    errors.headline = `Keep it under ${COPY_LIMITS.headline.max} characters`

  if (!variation.primaryText.trim()) errors.primaryText = 'Enter the primary text'
  else if (variation.primaryText.length > COPY_LIMITS.primaryText.max)
    errors.primaryText = `Keep it under ${COPY_LIMITS.primaryText.max} characters`

  if (variation.description.length > COPY_LIMITS.description.max)
    errors.description = `Keep it under ${COPY_LIMITS.description.max} characters`
  return errors
}

export function hasErrors(errors: VariationErrors): boolean {
  return Object.keys(errors).length > 0
}
