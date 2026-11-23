import type { ReactNode } from 'react'

interface FormSectionProps {
  title: string
  description: string
  children: ReactNode
}

/** A brief step: heading + muted subtitle, then its fields directly on the page. */
export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="space-y-8">
      <header className="space-y-1 pe-12">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>
      <div className="space-y-7">{children}</div>
    </section>
  )
}
