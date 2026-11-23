import { CopyButton } from '@/components/shared/CopyButton'
import type { MetaRecord } from '@/types/ad-api'

const KNOWN_IDS = [
  { key: 'campaignId', label: 'Campaign ID' },
  { key: 'adsetId', label: 'Ad set ID' },
  { key: 'creativeId', label: 'Creative ID' },
] as const

/** `adId` → `Ad ID`, `pixelId` → `Pixel ID`. */
function humanizeIdKey(key: string): string {
  const words = key
    .replace(/Id$/i, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
  return `${words.charAt(0).toUpperCase()}${words.slice(1)} ID`
}

/** Known IDs first, then any other `...Id` fields the backend returns. */
function collectIds(record: MetaRecord): { key: string; label: string; value: string }[] {
  const known = KNOWN_IDS.map(({ key, label }) => ({ key, label, value: record[key] }))
  const knownKeys = new Set<string>(KNOWN_IDS.map(({ key }) => key))
  const extra = Object.entries(record)
    .filter(([key, value]) => {
      const idLike = /Id$/.test(key) && !knownKeys.has(key)
      return idLike && (typeof value === 'string' || typeof value === 'number')
    })
    .map(([key, value]) => ({ key, label: humanizeIdKey(key), value: String(value) }))
  return [...known, ...extra]
}

export function MetaIdList({ record }: { record: MetaRecord }) {
  return (
    <dl className="divide-y rounded-lg border">
      {collectIds(record).map(({ key, label, value }) => (
        <div key={key} className="flex items-center gap-3 px-3 py-2">
          <dt className="w-28 shrink-0 text-sm text-muted-foreground">{label}</dt>
          <dd className="min-w-0 flex-1 truncate font-mono text-sm" title={value}>
            {value}
          </dd>
          <CopyButton value={value} label={label} />
        </div>
      ))}
    </dl>
  )
}
