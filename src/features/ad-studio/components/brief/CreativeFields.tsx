import { useId } from 'react'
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { MEDIA_TYPE_OPTIONS } from '@/lib/options'
import { goalUsesWebsite, type AdBrief, type AdBriefInput } from '@/types/brief'
import { FormSection } from './FormSection'

export function CreativeFields() {
  const { control } = useFormContext<AdBriefInput, any, AdBrief>()
  const goal = useWatch({ control, name: 'goal' })
  const mediaType = useWatch({ control, name: 'mediaType' })
  const mediaTypeLabelId = useId()

  return (
    <FormSection
      title="Creative & destination"
      description="The image or video for your ad and where people go when they tap it."
    >
      <FormField
        control={control}
        name="mediaType"
        render={({ field }) => (
          <FormItem>
            <FormLabel id={mediaTypeLabelId}>Media type</FormLabel>
            <FormControl>
              <RadioGroup
                ref={field.ref}
                aria-labelledby={mediaTypeLabelId}
                value={field.value}
                onValueChange={field.onChange}
                className="flex flex-wrap gap-2"
              >
                {MEDIA_TYPE_OPTIONS.map((option) => (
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

      <FormField
        control={control}
        name="mediaUrl"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{mediaType === 'video' ? 'Video URL' : 'Image URL'}</FormLabel>
            <FormControl>
              <Input
                type="url"
                inputMode="url"
                placeholder={mediaType === 'video' ? 'https://…/video.mp4' : 'https://…/photo.jpg'}
                {...field}
              />
            </FormControl>
            <FormDescription>
              {mediaType === 'video'
                ? 'A public https link to an MP4 or MOV file.'
                : 'A public https link to a JPG or PNG, ideally 1080×1080.'}{' '}
              Check the preview to make sure it loads.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      {!goal ? (
        <p className="text-sm text-muted-foreground">
          Choose a goal to set where your ad sends people.
        </p>
      ) : goalUsesWebsite(goal) ? (
        <FormField
          control={control}
          name="websiteUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Destination URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  inputMode="url"
                  placeholder="https://example.com/offer"
                  {...field}
                />
              </FormControl>
              <FormDescription>The landing page people visit after tapping the ad.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      ) : (
        <FormField
          control={control}
          name="whatsappNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>WhatsApp number</FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+923001234567"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                International format, no spaces. The ad opens a WhatsApp chat with this number.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </FormSection>
  )
}
