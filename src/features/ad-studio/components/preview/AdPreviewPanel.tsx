import { useState } from 'react'
import { FacebookAdPreview } from '@/features/ad-preview/FacebookAdPreview'
import { InstagramAdPreview } from '@/features/ad-preview/InstagramAdPreview'
import type { AdPreviewContent } from '@/features/ad-preview/previewParts'
import { cn } from '@/lib/cn'
import type { StudioState } from '../../model/studioState'
import { VARIATION_LETTERS, variationLabel } from '../../model/variations'

type Placement = 'facebook' | 'instagram'

const PLACEMENTS: readonly { value: Placement; label: string }[] = [
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
]

interface AdPreviewPanelProps {
  content: AdPreviewContent
  state: StudioState
  onSelectVariation: (index: number) => void
}

/** Live ad preview with a placement toggle and (after generating) a variation switcher. */
export function AdPreviewPanel({ content, state, onSelectVariation }: AdPreviewPanelProps) {
  const [placement, setPlacement] = useState<Placement>('facebook')
  const showVariations = state.stage !== 'brief' && state.variations.length > 1

  return (
    <section aria-labelledby="preview-heading" className="mx-auto max-w-[23rem] space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="preview-heading" className="text-sm font-medium">
          Preview
        </h2>
        <SegmentedControl
          label="Placement"
          value={placement}
          options={PLACEMENTS}
          onChange={setPlacement}
        />
      </div>

      {showVariations ? (
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">Showing</span>
          <SegmentedControl
            label="Previewed variation"
            value={String(state.activeVariation)}
            options={state.variations.map((_, index) => ({
              value: String(index),
              label: VARIATION_LETTERS[index] ?? String(index + 1),
              ariaLabel: variationLabel(index),
            }))}
            onChange={(value) => {
              onSelectVariation(Number(value))
            }}
          />
        </div>
      ) : null}

      {placement === 'facebook' ? (
        <FacebookAdPreview content={content} />
      ) : (
        <InstagramAdPreview content={content} />
      )}

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        {state.stage === 'brief'
          ? 'Updates as you type. The final copy is written by AI after you generate.'
          : 'Approximate rendering. Meta may display your ad slightly differently by placement.'}
      </p>
    </section>
  )
}

interface SegmentedOption<T extends string> {
  value: T
  label: string
  ariaLabel?: string
}

function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly SegmentedOption<T>[]
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-muted p-0.5 xl:bg-border/60">
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            aria-label={option.ariaLabel}
            onClick={() => {
              onChange(option.value)
            }}
            className={cn(
              'min-w-8 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40',
              selected
                ? 'bg-card text-foreground shadow-card'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
