import type { Metadata } from "next"
import { desc, eq } from "drizzle-orm"
import { IconChevronDown, IconSearch } from "@tabler/icons-react"

import PageSpotlight from "@/components/page-spotlight"
import { CardProject } from "@/components/shared/card-project"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { db } from "@/lib/db"
import { projects } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore selected web, mobile, and product projects built by Muhammad Yafi' Taqiyuddin.",
  path: "/projects",
})

export default async function ProjectsPage() {
  const publishedProjects = await db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(desc(projects.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Projects"
        description="Selected experiments, products, and applications I have built."
      />

      <section>
        <div className="flex flex-col gap-3 sm:flex-row">
          <InputGroup className="h-10 flex-1">
            <InputGroupInput
              aria-label="Search projects"
              placeholder="Search projects..."
            />
            <InputGroupAddon>
              <IconSearch aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="h-10 sm:w-36" />}
            >
              Type
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project type</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">
                  All types
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="web">Web</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mobile">
                  Mobile
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="ui-ux">
                  UI/UX
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="h-10 sm:w-44" />}
            >
              Category
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project category</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">
                  All categories
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="personal">
                  Personal Project
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="freelance">
                  Freelance
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="internship">
                  Internship
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="competition">
                  Competition
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section className="mt-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {publishedProjects.map((project) => (
            <CardProject
              key={project.id}
              title={project.title}
              description={project.description}
              imageUrl={project.cover}
              projectUrl={`/projects/${project.slug}`}
              kategory={project.category}
              techStacks={project.stack}
            />
          ))}
        </div>
        {publishedProjects.length === 0 && (
          <p className="rounded-xl border p-8 text-center text-muted-foreground">
            No projects published yet.
          </p>
        )}
      </section>
    </div>
  )
}
