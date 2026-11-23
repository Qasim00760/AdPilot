import { useId } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { GENDER_OPTIONS } from '@/lib/options'
import { AGE_MAX, AGE_MIN, type AdBrief, type AdBriefInput } from '@/types/brief'
import { FormSection } from './FormSection'

function ageText(age: number): string {
  return age >= AGE_MAX ? `${AGE_MAX}+` : String(age)
}

export function AudienceFields() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()
  const genderLabelId = useId()

  return (
    <FormSection title="Audience" description="Who should see your ad?">
      <AgeRangeField />

      <FormField<AdBriefInput, 'gender', AdBrief>
        control={control}
        name="gender"
        render={({ field }) => (
          <FormItem>
            <FormLabel id={genderLabelId}>Gender</FormLabel>
            <FormControl>
              <RadioGroup
                ref={field.ref}
                aria-labelledby={genderLabelId}
                value={field.value}
                onValueChange={field.onChange}
                className="flex flex-wrap gap-2"
              >
                {GENDER_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className="flex h-10 cursor-pointer items-center gap-2 rounded-md border px-3.5 text-sm transition-colors duration-150 hover:border-input has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/30 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50"
                  >
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </label>
                ))}
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField<AdBriefInput, 'targetAudience', AdBrief>
        control={control}
        name="targetAudience"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Target audience</FormLabel>
            <FormControl>
              <Textarea
                rows={3}
                placeholder="e.g. Remote workers, professionals, tech enthusiasts"
                {...field}
              />
            </FormControl>
            <FormDescription>
              Describe your ideal customers. The AI writes the copy for them.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </FormSection>
  )
}

function AgeRangeField() {
  const { control, formState } = useFormContext<AdBriefInput, any, AdBrief>()
  const min = useController({ control, name: 'ageMin' })
  const max = useController({ control, name: 'ageMax' })
  const labelId = useId()
  const error = min.fieldState.error ?? max.fieldState.error

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <Label id={labelId} asChild>
          <span>Age range</span>
        </Label>
        <span className="text-sm font-medium tabular-nums" aria-hidden="true">
          {ageText(min.field.value)} – {ageText(max.field.value)}
        </span>
      </div>
      <Slider
        aria-labelledby={labelId}
        min={AGE_MIN}
        max={AGE_MAX}
        step={1}
        minStepsBetweenThumbs={1}
        value={[min.field.value, max.field.value]}
        onValueChange={([nextMin, nextMax]) => {
          if (nextMin !== undefined) min.field.onChange(nextMin)
          if (nextMax !== undefined) max.field.onChange(nextMax)
        }}
        disabled={formState.isSubmitting}
        thumbLabels={['Minimum age', 'Maximum age']}
        getValueText={ageText}
        className="py-2"
      />
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive dark:text-red-400">
          {error.message}
        </p>
      ) : null}
    </div>
  )
}
