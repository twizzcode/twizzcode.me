import type { Metadata } from "next"
import { connection } from "next/server"
import { desc, eq } from "drizzle-orm"

import { AchievementsBrowser } from "@/components/achievements-browser"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { achievements } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Achievements",
  description:
    "Browse competitions, certifications, organizations, and events achieved by Muhammad Yafi' Taqiyuddin.",
  path: "/achievements",
})

export default async function AchievementsPage() {
  await connection()
  const publishedAchievements = await db
    .select({
      id: achievements.id,
      title: achievements.title,
      type: achievements.type,
      issuer: achievements.issuer,
      date: achievements.date,
      reference: achievements.reference,
      image: achievements.image,
      tags: achievements.tags,
      description: achievements.description,
    })
    .from(achievements)
    .where(eq(achievements.published, true))
    .orderBy(desc(achievements.date), desc(achievements.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Achievements"
        description="Milestones, awards, and accomplishments collected along the way."
      />
      <AchievementsBrowser achievements={publishedAchievements} />
    </div>
  )
}
