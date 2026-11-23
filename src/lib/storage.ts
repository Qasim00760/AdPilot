/** Removes a localStorage entry; does nothing when storage is blocked. */
export function removeStored(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Nothing to remove.
  }
}
