import { format, isValid } from 'date-fns'

const pkr = new Intl.NumberFormat('en-PK', {
  style: 'currency',
  currency: 'PKR',
  maximumFractionDigits: 0,
})

/** `1500` → `Rs 1,500` (locale currency symbol). */
export function formatPkr(amount: number): string {
  return pkr.format(amount)
}

/** Formats a datetime-local or ISO string as e.g. `Sat, 1 Nov 2026, 9:00 AM`. */
export function formatDateTime(value: string): string {
  const date = new Date(value)
  return isValid(date) ? format(date, 'EEE, d MMM yyyy, h:mm a') : value
}

/** `datetime-local` value for a Date, in local time (`YYYY-MM-DDTHH:mm`). */
export function toDateTimeLocal(date: Date): string {
  return format(date, "yyyy-MM-dd'T'HH:mm")
}

/** Hostname for display in the ad preview link strip, e.g. `KHANBAKERY.PK`. */
export function displayDomain(url: string): string | undefined {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toUpperCase()
  } catch {
    return undefined
  }
}
