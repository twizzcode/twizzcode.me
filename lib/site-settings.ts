import { eq } from "drizzle-orm"

import { db } from "@/lib/db"
import { siteSettings } from "@/lib/db/site-schema"
import { defaultSkillIcons } from "@/lib/skills"

export const defaultSiteSettings = {
  id: "site",
  skills: defaultSkillIcons,
  instagram: "https://www.instagram.com/twizzcode/",
  tiktok: "https://www.tiktok.com/@yav.taqq",
  email: "twizzcode@gmail.com",
  github: "https://github.com/twizzcode",
  linkedin: "https://www.linkedin.com/in/muhyafitaqq/",
}

export async function getSiteSettings() {
  const [settings] = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, "site"))
    .limit(1)

  return settings ?? defaultSiteSettings
}
