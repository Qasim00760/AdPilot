import { CheckIcon, CopyIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'

interface CopyButtonProps {
  value: string
  /** What is being copied, for screen readers and the tooltip, e.g. "campaign ID". */
  label: string
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  async function handleCopy() {
    const ok = await copy(value)
    if (ok) toast.success(`Copied ${label}`)
    else toast.error(`Couldn't copy ${label}. Select and copy it manually.`)
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
        >
          {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{copied ? 'Copied' : `Copy ${label}`}</TooltipContent>
    </Tooltip>
  )
}
