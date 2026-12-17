export const achievementTypes = [
  "Competition",
  "Award",
  "Certification",
  "Organization",
  "Event",
] as const

export type AchievementType = (typeof achievementTypes)[number]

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
