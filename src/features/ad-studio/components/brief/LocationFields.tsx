import { useFormContext } from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { COUNTRIES } from '@/lib/options'
import type { AdBrief, AdBriefInput } from '@/types/brief'
import { FormSection } from './FormSection'

export function LocationFields() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()

  return (
    <FormSection title="Location" description="Where should your ad be shown?">
      <FormField
        control={control}
        name="country"
        render={({ field }) => (
          <FormItem className="sm:max-w-xs">
            <FormLabel>Target country</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
                  <SelectValue placeholder="Choose a country" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {COUNTRIES.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>The ad runs across the whole country.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </FormSection>
  )
}
