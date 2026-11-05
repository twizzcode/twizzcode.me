import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { ExperienceForm } from "@/components/admin/about-entry-form"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { experiences } from "@/lib/db/site-schema"

type ExperiencePageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}

export default async function ExperiencePage({
  params,
  searchParams,
}: ExperiencePageProps) {
  const { id } = await params
  const { error } = await searchParams
  const entry =
    id === "new"
      ? undefined
      : (
          await db
            .select()
            .from(experiences)
            .where(eq(experiences.id, id))
            .limit(1)
        )[0]

  if (id !== "new" && !entry) notFound()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title={entry ? "Edit experience" : "Add experience"}
        description="Manage experience information, details, and visibility."
        showSpotlight={false}
      />
      <ExperienceForm entry={entry} error={error} />
    </div>
  )
}
