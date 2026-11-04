import assert from "node:assert/strict"

import { achievementTypes, parseAchievementTags } from "./achievements"

assert.deepEqual(parseAchievementTags(" AI, Web, AI, , Sustainability "), [
  "AI",
  "Web",
  "Sustainability",
])
assert.equal(new Set(achievementTypes).size, achievementTypes.length)
