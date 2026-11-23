import * as SliderPrimitive from '@radix-ui/react-slider'
import * as React from 'react'
import { cn } from '@/lib/cn'

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /** Accessible names for each thumb. */
  thumbLabels: string[]
  /** Optional human-readable text for each thumb value. */
  getValueText?: (value: number) => string
}

export const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  ({ className, thumbLabels, getValueText, ...props }, ref) => {
    const value = props.value
    return (
      <SliderPrimitive.Root
        ref={ref}
        className={cn(
          'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50',
          className,
        )}
        {...props}
      >
        <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-border">
          <SliderPrimitive.Range className="absolute h-full bg-primary" />
        </SliderPrimitive.Track>
        {thumbLabels.map((label, index) => {
          const thumbValue = value?.[index]
          return (
            <SliderPrimitive.Thumb
              key={label}
              aria-label={label}
              aria-valuetext={
                getValueText && thumbValue !== undefined ? getValueText(thumbValue) : undefined
              }
              className="block size-4 shrink-0 rounded-full border-2 border-primary bg-card transition-[color,box-shadow] hover:ring-4 hover:ring-ring/15 focus-visible:ring-4 focus-visible:ring-ring/30 focus-visible:outline-hidden disabled:pointer-events-none"
            />
          )
        })}
      </SliderPrimitive.Root>
    )
  },
)
Slider.displayName = SliderPrimitive.Root.displayName
