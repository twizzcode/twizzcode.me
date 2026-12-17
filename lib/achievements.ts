export const achievementTypes = [
  "Competition",
  "Award",
  "Certification",
  "Organization",
  "Event",
] as const

export type AchievementType = (typeof achievementTypes)[number]

export function isAchievementDate(value: string) {
  if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  )
}

const achievementDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

export function formatAchievementDate(value: string) {
  return achievementDateFormatter.format(new Date(`${value}T00:00:00Z`))
}

export function parseAchievementTags(value: string) {
  return [
    ...new Set(
      value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    ),
  ]
}
