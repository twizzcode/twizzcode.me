import assert from "node:assert/strict"

import {
  achievementTypes,
  formatAchievementDate,
  isAchievementDate,
  parseAchievementTags,
} from "./achievements"

assert.deepEqual(parseAchievementTags(" AI, Web, AI, , Sustainability "), [
  "AI",
  "Web",
  "Sustainability",
])
assert.equal(new Set(achievementTypes).size, achievementTypes.length)

assert.equal(isAchievementDate("2024-02-29"), true)
assert.equal(isAchievementDate("2025-02-29"), false)
assert.equal(isAchievementDate("0000-01-01"), false)
assert.equal(isAchievementDate("27 April 2025"), false)
assert.equal(formatAchievementDate("2025-04-27"), "27 April 2025")
