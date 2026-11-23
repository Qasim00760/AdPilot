import { useFormContext } from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { AdBrief, AdBriefInput } from '@/types/brief'
import { FormSection } from './FormSection'

export function BusinessFields() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()

  return (
    <FormSection title="Business" description="Tell the AI who you are and what you're promoting.">
      <FormField
        control={control}
        name="businessName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Business name</FormLabel>
            <FormControl>
              <Input autoComplete="organization" placeholder="e.g. Devsil Tech" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="product"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Product or service description</FormLabel>
            <FormControl>
              <Textarea
                rows={4}
                placeholder="e.g. AuraFlow Noise-Cancelling Headphones with 40-hour battery"
                {...field}
              />
            </FormControl>
            <FormDescription>What you sell. Specific details produce better ads.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="tone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Tone of voice</FormLabel>
            <FormControl>
              <Input placeholder="e.g. Persuasive, premium, benefit-driven" {...field} />
            </FormControl>
            <FormDescription>
              How the ad copy should sound. Mention a language (e.g. &ldquo;in Urdu&rdquo;) to get
              copy in that language.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </FormSection>
  )
}
