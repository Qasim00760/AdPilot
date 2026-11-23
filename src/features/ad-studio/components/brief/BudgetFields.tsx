import { useFormContext, useWatch } from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { formatPkr, toDateTimeLocal } from '@/lib/format'
import { MIN_DAILY_BUDGET_PKR, type AdBrief, type AdBriefInput } from '@/types/brief'
import { FormSection } from './FormSection'

export function BudgetFields() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()

  return (
    <FormSection
      title="Budget & schedule"
      description="How much to spend per day and when to start. Charged in PKR."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          control={control}
          name="dailyBudget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Daily budget (PKR)</FormLabel>
              <div className="relative">
                <span
                  className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-sm text-muted-foreground"
                  aria-hidden="true"
                >
                  PKR
                </span>
                <FormControl>
                  <Input inputMode="numeric" placeholder="1500" className="ps-12" {...field} />
                </FormControl>
              </div>
              <FormDescription>Minimum PKR {MIN_DAILY_BUDGET_PKR} per day.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="startDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Start date and time</FormLabel>
              <FormControl>
                <Input type="datetime-local" min={toDateTimeLocal(new Date())} {...field} />
              </FormControl>
              <FormDescription>In your local time.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <SpendEstimate />
    </FormSection>
  )
}

function SpendEstimate() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()
  const raw = useWatch({ control, name: 'dailyBudget' })
  const daily = Number(raw)
  if (!raw || !Number.isFinite(daily) || daily < MIN_DAILY_BUDGET_PKR) return null

  return (
    <p className="rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed" aria-live="polite">
      Estimated spend: <strong>{formatPkr(daily * 7)}</strong> per week ·{' '}
      <strong>{formatPkr(daily * 30)}</strong> per 30 days. The campaign runs until you pause it.
    </p>
  )
}
