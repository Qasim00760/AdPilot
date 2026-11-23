import { useCallback, useEffect, useRef, useState } from 'react'

const RESET_AFTER_MS = 2000

/** Copies text and exposes a short-lived `copied` flag for feedback. */
export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    [],
  )

  const copy = useCallback(async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return false
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setCopied(false)
    }, RESET_AFTER_MS)
    return true
  }, [])

  return { copied, copy }
}
