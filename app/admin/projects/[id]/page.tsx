import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { ProjectForm } from "@/components/admin/project-form"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { projects } from "@/lib/db/site-schema"

type EditProjectPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}

export default async function EditProjectPage({
  params,
  searchParams,
}: EditProjectPageProps) {
  const { id } = await params
  const { error } = await searchParams
  const project =
    id === "new"
      ? undefined
      : (
          await db.select().from(projects).where(eq(projects.id, id)).limit(1)
        )[0]

  if (id !== "new" && !project) notFound()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title={project ? "Edit project" : "Add project"}
        description={
          project
            ? "Update project content and visibility."
            : "Create a new project."
        }
        showSpotlight={false}
      />
      <ProjectForm project={project} error={error} />
    </div>
  )
}
