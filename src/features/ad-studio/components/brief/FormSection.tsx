import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'

interface FormSectionProps {
  title: string
  description: string
  children: ReactNode
}

/** A brief step: large heading + muted subtitle, then its fields in one card. */
export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="space-y-6">
      <header className="space-y-1.5 pe-12">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>
      <Card className="gap-0 p-6 sm:p-7">
        <div className="space-y-6">{children}</div>
      </Card>
    </section>
  )
}
