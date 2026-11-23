import { useEffect, useRef, type ReactNode } from 'react'

interface StageHeadingProps {
  children: ReactNode
  /** Move focus here on mount, so keyboard and screen-reader users land on the new step. */
  focusOnMount: boolean
}

export function StageHeading({ children, focusOnMount }: StageHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (focusOnMount) ref.current?.focus()
  }, [focusOnMount])

  return (
    <h2 ref={ref} tabIndex={-1} className="text-xl font-semibold tracking-tight outline-none">
      {children}
    </h2>
  )
}
