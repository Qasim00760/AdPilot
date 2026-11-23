import { EllipsisIcon, FileTextIcon, Trash2Icon } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Stage } from '../model/studioState'

const DISCARD_DESCRIPTIONS: Record<Stage, string> = {
  brief: 'This clears every field in the brief.',
  copies: 'This clears the brief and the generated copies, including your edits.',
  published:
    'This clears everything here. The paused campaign stays in your Meta ad account; delete it in Ads Manager if you no longer need it.',
  live: 'This clears everything here. Your live campaign keeps running in Meta.',
}

interface StudioActionsMenuProps {
  stage: Stage
  onLoadExample: () => void
  onDiscard: () => void
  disabled: boolean
}

/** Secondary page actions ("Load example brief", "Discard") behind a compact menu. */
export function StudioActionsMenu({
  stage,
  onLoadExample,
  onDiscard,
  disabled,
}: StudioActionsMenuProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="-me-2 size-9 text-muted-foreground"
            disabled={disabled}
            aria-label="More actions"
          >
            <EllipsisIcon aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          {stage === 'brief' ? (
            <>
              <DropdownMenuItem onSelect={onLoadExample}>
                <FileTextIcon aria-hidden="true" />
                Load example brief
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          ) : null}
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => {
              setConfirmOpen(true)
            }}
          >
            <Trash2Icon aria-hidden="true" />
            Discard
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Discard this ad?"
        description={DISCARD_DESCRIPTIONS[stage]}
        confirmLabel="Discard"
        tone="destructive"
        onConfirm={onDiscard}
      />
    </>
  )
}
