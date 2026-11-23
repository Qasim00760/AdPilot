import { useId, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/cn'
import type { EditableVariation } from '../../model/studioState'
import { COPY_LIMITS, validateVariation } from '../../model/variations'

type Field = keyof EditableVariation

interface VariationFieldsProps {
  variation: EditableVariation
  onChange: (patch: Partial<EditableVariation>) => void
  disabled: boolean
  /** Show errors on untouched fields too (after a save attempt). */
  showAllErrors: boolean
}

const FIELD_LABELS: Record<Field, string> = {
  headline: 'Headline',
  primaryText: 'Primary text',
  description: 'Description (optional)',
}

export function VariationFields({
  variation,
  onChange,
  disabled,
  showAllErrors,
}: VariationFieldsProps) {
  const baseId = useId()
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const errors = validateVariation(variation)

  function fieldProps(field: Field) {
    const id = `${baseId}-${field}`
    const error = showAllErrors || touched[field] ? errors[field] : undefined
    return {
      id,
      value: variation[field],
      disabled,
      // Auto-detects Urdu/Arabic and switches to right-to-left.
      dir: 'auto',
      'aria-invalid': Boolean(error),
      'aria-describedby': `${id}-count${error ? ` ${id}-error` : ''}`,
      onChange: (event: { target: { value: string } }) => {
        onChange({ [field]: event.target.value })
      },
      onBlur: () => {
        setTouched((current) => ({ ...current, [field]: true }))
      },
      error,
    }
  }

  return (
    <div className="grid gap-5">
      {(['headline', 'primaryText', 'description'] as const).map((field) => {
        const { error, ...props } = fieldProps(field)
        return (
          <div key={field} className="grid gap-2">
            <Label htmlFor={props.id} className={cn(error && 'text-destructive dark:text-red-400')}>
              {FIELD_LABELS[field]}
            </Label>
            {field === 'primaryText' ? <Textarea rows={5} {...props} /> : <Input {...props} />}
            <div className="flex items-start justify-between gap-3">
              {error ? (
                <p
                  id={`${props.id}-error`}
                  className="text-sm font-medium text-destructive dark:text-red-400"
                >
                  {error}
                </p>
              ) : (
                <span />
              )}
              <CharCount
                id={`${props.id}-count`}
                length={variation[field].length}
                limit={COPY_LIMITS[field].recommended}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CharCount({ id, length, limit }: { id: string; length: number; limit: number }) {
  const over = length > limit
  return (
    <p
      id={id}
      className={cn(
        'shrink-0 text-xs tabular-nums',
        over ? 'font-medium text-warning-soft-foreground' : 'text-muted-foreground',
      )}
    >
      {length}/{limit}
      <span className="sr-only"> characters, {limit} recommended</span>
      {over ? <span aria-hidden="true"> · may be cut off</span> : null}
    </p>
  )
}
