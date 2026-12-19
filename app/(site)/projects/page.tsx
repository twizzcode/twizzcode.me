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

const defaultProjectTypes = ["Web", "Mobile", "UI/UX"]
const defaultProjectCategories = [
  "Personal Project",
  "Freelance",
  "Internship",
  "Competition",
]

function optionsWithCounts(defaults: string[], values: string[]) {
  const options = [...new Set([...defaults, ...values])]
  return options.map((label) => ({
    label,
    count: values.filter((value) => value === label).length,
  }))
}

export default async function ProjectsPage() {
  const publishedProjects = await db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      description: projects.description,
      cover: projects.cover,
      category: projects.category,
      type: projects.type,
      stack: projects.stack,
    })
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(desc(projects.createdAt))
  const typeOptions = optionsWithCounts(
    defaultProjectTypes,
    publishedProjects.map((project) => project.type)
  )
  const categoryOptions = optionsWithCounts(
    defaultProjectCategories,
    publishedProjects.map((project) => project.category)
  )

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
              render={
                <Button variant="outline" className="h-10 gap-3 sm:w-40" />
              }
            >
              <span className="text-xs text-muted-foreground tabular-nums">
                {publishedProjects.length}
              </span>
              Type
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="sm:w-40">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project type</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">
                  <span className="w-5 text-xs text-muted-foreground tabular-nums">
                    {publishedProjects.length}
                  </span>
                  All types
                </DropdownMenuRadioItem>
                {typeOptions.map((option) => (
                  <DropdownMenuRadioItem
                    key={option.label}
                    value={option.label}
                  >
                    <span className="w-5 text-xs text-muted-foreground tabular-nums">
                      {option.count}
                    </span>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" className="h-10 gap-3 sm:w-52" />
              }
            >
              <span className="text-xs text-muted-foreground tabular-nums">
                {publishedProjects.length}
              </span>
              Category
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="sm:w-52">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project category</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">
                  <span className="w-5 text-xs text-muted-foreground tabular-nums">
                    {publishedProjects.length}
                  </span>
                  All categories
                </DropdownMenuRadioItem>
                {categoryOptions.map((option) => (
                  <DropdownMenuRadioItem
                    key={option.label}
                    value={option.label}
                  >
                    <span className="w-5 text-xs text-muted-foreground tabular-nums">
                      {option.count}
                    </span>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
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
