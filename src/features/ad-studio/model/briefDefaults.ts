import { addDays, setHours, startOfHour } from 'date-fns'
import { toDateTimeLocal } from '@/lib/format'
import {
  DEFAULT_AGE_MAX,
  DEFAULT_AGE_MIN,
  DEFAULT_COUNTRY,
  type AdBriefInput,
} from '@/types/brief'

/** Default start: tomorrow at 10:00 AM (per the backend spec). */
function tomorrowAtTen(): string {
  return toDateTimeLocal(startOfHour(setHours(addDays(new Date(), 1), 10)))
}

/** Blank form with the spec's defaults. `goal` and `country` start unset so the user chooses deliberately. */
export function emptyBrief(): Partial<AdBriefInput> {
  return {
    businessName: '',
    product: '',
    tone: 'Persuasive, friendly, benefit-driven',
    country: '',
    ageMin: DEFAULT_AGE_MIN,
    ageMax: DEFAULT_AGE_MAX,
    gender: 'all',
    targetAudience: '',
    dailyBudget: '',
    startDate: tomorrowAtTen(),
    mediaType: 'image',
    mediaUrl: '',
    websiteUrl: '',
    whatsappNumber: '',
  }
}

/** Demo data matching the example in docs/BACKEND_SPEC.md. */
export function exampleBrief(): AdBriefInput {
  return {
    businessName: 'Devsil Tech',
    product: 'AuraFlow Noise-Cancelling Headphones',
    tone: 'Persuasive, premium, benefit-driven',
    goal: 'OUTCOME_TRAFFIC',
    country: DEFAULT_COUNTRY,
    ageMin: DEFAULT_AGE_MIN,
    ageMax: DEFAULT_AGE_MAX,
    gender: 'all',
    targetAudience: 'Remote workers, professionals, tech enthusiasts',
    dailyBudget: '500',
    startDate: tomorrowAtTen(),
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    websiteUrl: 'https://facebook.com/1247875251747424',
    whatsappNumber: '',
  }
}
