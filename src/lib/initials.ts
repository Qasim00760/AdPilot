/** `Devsil Tech` → `DT` (up to two letters). */
export function initials(name: string, fallback = '?'): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('') || fallback
  )
}
