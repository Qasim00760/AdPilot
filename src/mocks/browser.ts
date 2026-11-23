import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

/** Only imported when VITE_USE_MOCKS=true, so MSW never ships in a real-API build path. */
export const worker = setupWorker(...handlers)
