import Link from "next/link"
import { asc, desc } from "drizzle-orm"
import { IconPlus } from "@tabler/icons-react"

import { AboutEntriesTable } from "@/components/admin/about-entries-table"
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
import { educations, experiences } from "@/lib/db/site-schema"

export default async function AboutAdminPage() {
  const [education, experience] = await Promise.all([
    db
      .select()
      .from(educations)
      .orderBy(asc(educations.sortOrder), desc(educations.createdAt)),
    db
      .select()
      .from(experiences)
      .orderBy(asc(experiences.sortOrder), desc(experiences.createdAt)),
  ])

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="About"
        description="Manage education and experience separately."
        showSpotlight={false}
      />
      <Card>
        <CardHeader>
          <CardTitle>Education</CardTitle>
          <CardDescription>
            Manage static education cards shown on public About page.
          </CardDescription>
          <CardAction>
            <Link
              href="/admin/about/education/new"
              className={buttonVariants()}
            >
              <IconPlus />
              Add education
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <AboutEntriesTable entries={education} type="education" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Experience</CardTitle>
          <CardDescription>
            Manage experience cards and collapsible details.
          </CardDescription>
          <CardAction>
            <Link
              href="/admin/about/experience/new"
              className={buttonVariants()}
            >
              <IconPlus />
              Add experience
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <AboutEntriesTable entries={experience} type="experience" />
        </CardContent>
      </Card>
    </div>
  )
}
