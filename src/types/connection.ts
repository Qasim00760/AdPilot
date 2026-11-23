/**
 * The Meta assets ads are published to. Today these come from env config
 * (the backend holds the token); later they will come from a connect flow.
 */
export interface MetaConnection {
  pageName: string
  pageId: string
  adAccountId: string
  /** Page profile picture URL (optional; initials are shown without it). */
  pictureUrl?: string
  currency: 'PKR'
}
