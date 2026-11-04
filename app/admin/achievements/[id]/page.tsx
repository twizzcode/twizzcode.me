import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { AchievementForm } from "@/components/admin/achievement-form"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { achievements } from "@/lib/db/site-schema"

type EditAchievementPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}

export default async function EditAchievementPage({
  params,
  searchParams,
}: EditAchievementPageProps) {
  const { id } = await params
  const { error } = await searchParams
  const achievement =
    id === "new"
      ? undefined
      : (
          await db
            .select()
            .from(achievements)
            .where(eq(achievements.id, id))
            .limit(1)
        )[0]

  if (id !== "new" && !achievement) notFound()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title={achievement ? "Edit achievement" : "Add achievement"}
        description={
          achievement
            ? "Update achievement content and visibility."
            : "Create a new achievement."
        }
        showSpotlight={false}
      />
      <AchievementForm achievement={achievement} error={error} />
    </div>
  )
}
