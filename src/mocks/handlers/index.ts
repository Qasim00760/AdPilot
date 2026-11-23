import type { RequestHandler } from 'msw'
import { adHandlers } from './ads'

/** One handler module per resource; add new ones here. */
export const handlers: RequestHandler[] = [...adHandlers]
