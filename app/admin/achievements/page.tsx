import Link from "next/link"
import { desc } from "drizzle-orm"
import { IconPlus } from "@tabler/icons-react"

import { AchievementsTable } from "@/components/admin/achievements-table"
import PageSpotlight from "@/components/page-spotlight"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { db } from "@/lib/db"
import { achievements } from "@/lib/db/site-schema"

export default async function AchievementsAdminPage() {
  const allAchievements = await db
    .select()
    .from(achievements)
    .orderBy(desc(achievements.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Achievements"
        description="Manage achievements shown on your portfolio."
        showSpotlight={false}
      />
      <Card>
        <CardHeader>
          <CardTitle>All achievements</CardTitle>
          <CardDescription>
            Edit, delete, or change achievement visibility.
          </CardDescription>
          <CardAction>
            <Link href="/admin/achievements/new" className={buttonVariants()}>
              <IconPlus />
              Add achievement
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <AchievementsTable achievements={allAchievements} />
        </CardContent>
      </Card>
    </div>
  )
}
