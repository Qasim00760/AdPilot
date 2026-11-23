import { env } from '@/lib/env'
import type { MetaConnection } from '@/types/connection'

/**
 * Today the connected Page and ad account are configured on the backend and
 * mirrored in env for display. When a connect flow exists, replace this with a
 * TanStack Query hook (e.g. `useConnection()` calling GET /me/connection) and
 * wrap the routes in a ProtectedRoute; consumers keep the same shape.
 */
function getMetaConnection(): MetaConnection | null {
  const { pageName, pageId, adAccountId, pictureUrl } = env.meta
  if (!pageName || !pageId || !adAccountId) return null
  return { pageName, pageId, adAccountId, pictureUrl, currency: 'PKR' }
}

export const metaConnection = getMetaConnection()
