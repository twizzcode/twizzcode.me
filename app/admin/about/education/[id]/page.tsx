import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { EducationForm } from "@/components/admin/about-entry-form"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { educations } from "@/lib/db/site-schema"

type EducationPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}

export default async function EducationPage({
  params,
  searchParams,
}: EducationPageProps) {
  const { id } = await params
  const { error } = await searchParams
  const entry =
    id === "new"
      ? undefined
      : (
          await db
            .select()
            .from(educations)
            .where(eq(educations.id, id))
            .limit(1)
        )[0]

  if (id !== "new" && !entry) notFound()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title={entry ? "Edit education" : "Add education"}
        description="Manage education information and visibility."
        showSpotlight={false}
      />
      <EducationForm entry={entry} error={error} />
    </div>
  )
}
