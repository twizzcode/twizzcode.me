import Link from "next/link"
import { desc } from "drizzle-orm"
import { IconPlus } from "@tabler/icons-react"

import { ProjectsTable } from "@/components/admin/projects-table"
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
import { projects } from "@/lib/db/site-schema"

export default async function ProjectsAdminPage() {
  const allProjects = await db
    .select()
    .from(projects)
    .orderBy(desc(projects.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Projects"
        description="Manage projects shown on your portfolio."
        showSpotlight={false}
      />
      <Card>
        <CardHeader>
          <CardTitle>All projects</CardTitle>
          <CardDescription>
            Edit, delete, or change project visibility.
          </CardDescription>
          <CardAction>
            <Link href="/admin/projects/new" className={buttonVariants()}>
              <IconPlus />
              Add project
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <ProjectsTable projects={allProjects} />
        </CardContent>
      </Card>
    </div>
  )
}
