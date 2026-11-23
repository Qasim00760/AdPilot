import { formatDateTime, formatPkr } from '@/lib/format'
import { countryName, genderLabel, GOAL_LABELS } from '@/lib/options'
import type { PublishAdDraft } from '@/types/ad-api'
import { AGE_MAX } from '@/types/brief'

/** Key facts about the campaign, shared by the paused summary and the success screen. */
export function CampaignFacts({
  draft,
  variationCount,
}: {
  draft: PublishAdDraft
  variationCount: number
}) {
  const maxAge = draft.ageMax >= AGE_MAX ? `${AGE_MAX}+` : String(draft.ageMax)
  const genders =
    draft.gender && draft.gender !== 'all' ? genderLabel(draft.gender).toLowerCase() : 'all genders'
  const facts = [
    { label: 'Daily budget', value: formatPkr(draft.dailyBudget) },
    { label: 'Starts', value: formatDateTime(draft.startDate) },
    { label: 'Goal', value: GOAL_LABELS[draft.campaignGoal] },
    { label: 'Country', value: countryName(draft.country) },
    {
      label: 'Audience',
      value: `Ages ${draft.ageMin}–${maxAge}, ${genders}`,
    },
    { label: 'Ad variations', value: String(variationCount) },
  ]

  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {facts.map(({ label, value }) => (
        <div key={label} className="space-y-0.5">
          <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
          <dd className="text-sm font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
