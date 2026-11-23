import {
  GlobeIcon,
  MessageCircleIcon,
  ShoppingBagIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react'
import { useId } from 'react'
import { useFormContext } from 'react-hook-form'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { GOAL_LABELS } from '@/lib/options'
import { GOALS, type AdBrief, type AdBriefInput, type Goal } from '@/types/brief'
import { FormSection } from './FormSection'

const GOAL_DETAILS: Record<Goal, { icon: LucideIcon; description: string }> = {
  OUTCOME_TRAFFIC: { icon: GlobeIcon, description: 'Send people to your landing page' },
  OUTCOME_LEADS: { icon: UsersIcon, description: 'Collect sign-ups from interested people' },
  OUTCOME_SALES: { icon: ShoppingBagIcon, description: 'Drive purchases on your website' },
  MESSAGES: { icon: MessageCircleIcon, description: 'Start chats with customers on WhatsApp' },
}

export function GoalField() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()
  const labelId = useId()

  return (
    <FormSection title="Goal" description="What should people do after seeing your ad?">
      <FormField
        control={control}
        name="goal"
        render={({ field }) => (
          <FormItem>
            <FormLabel id={labelId}>Campaign goal</FormLabel>
            <FormControl>
              <RadioGroup
                ref={field.ref}
                aria-labelledby={labelId}
                value={field.value ?? ''}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                className="grid gap-3 sm:grid-cols-2"
              >
                {GOALS.map((goal) => {
                  const { icon: Icon, description } = GOAL_DETAILS[goal]
                  return (
                    <label
                      key={goal}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors duration-150 hover:border-input has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/30 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50"
                    >
                      <RadioGroupItem value={goal} className="order-last mt-0.5" />
                      <span className="min-w-0 flex-1 space-y-1">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                          {GOAL_LABELS[goal]}
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted-foreground">{description}</span>
                      </span>
                    </label>
                  )
                })}
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </FormSection>
  )
}
