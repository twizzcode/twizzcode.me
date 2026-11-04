import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { and, eq } from "drizzle-orm"
import { cache } from "react"
import StackIcon, { type IconName } from "tech-stack-icons"
import {
  IconArrowLeft,
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react"

import { RichTextContent } from "@/components/editor/rich-text-content"
import Link from "@/components/navigation-link"
import { ShareButton } from "@/components/share-button"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { db } from "@/lib/db"
import { projects } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

type ProjectPageProps = { params: Promise<{ slug: string }> }

const getProject = cache(async (slug: string) => {
  return (
    await db
      .select()
      .from(projects)
      .where(and(eq(projects.slug, slug), eq(projects.published, true)))
      .limit(1)
  )[0]
})

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = await getProject((await params).slug)
  return project
    ? createPageMetadata({
        title: project.title,
        description: project.description,
        path: `/projects/${project.slug}`,
        image: project.cover,
      })
    : { title: "Project not found", robots: { index: false, follow: false } }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = await getProject((await params).slug)
  if (!project) notFound()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-10 sm:py-14">
      <header className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            {project.description}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <p className="text-sm font-medium text-muted-foreground">
            Tech stack
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <TooltipProvider>
              {project.stack.map((tech) => (
                <Tooltip key={`${tech.name}-${tech.icon}`}>
                  <TooltipTrigger
                    render={
                      <span
                        aria-label={tech.name}
                        className="size-6 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        role="img"
                        tabIndex={0}
                      />
                    }
                  >
                    <StackIcon
                      name={tech.icon as IconName}
                      className="size-6"
                    />
                  </TooltipTrigger>
                  <TooltipContent>{tech.name}</TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
          <span className="absolute top-3 right-3 z-10 rounded-full border bg-background/90 px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-sm">
            {project.category}
          </span>
          <Image
            src={project.cover}
            alt={`${project.title} project preview`}
            fill
            priority
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants()}
          >
            <IconExternalLink aria-hidden="true" />
            Live demo
          </a>
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            <IconBrandGithub aria-hidden="true" />
            GitHub
          </a>
          <ShareButton title={project.title} type="project" />
        </div>
      </header>

      <Separator />
      <div className="text-muted-foreground">
        <RichTextContent content={project.content} />
      </div>
      <Separator />
      <nav aria-label="Project navigation">
        <Link
          href="/projects"
          className={buttonVariants({ variant: "outline" })}
        >
          <IconArrowLeft aria-hidden="true" />
          All projects
        </Link>
      </nav>
    </div>
  )
}
