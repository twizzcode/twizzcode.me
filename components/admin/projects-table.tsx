"use client"

import Image from "next/image"
import Link from "next/link"
import { useTransition } from "react"
import { IconEye, IconEyeOff, IconPencil, IconTrash } from "@tabler/icons-react"

import { deleteProject, toggleProject } from "@/app/admin/actions"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Project = {
  id: string
  title: string
  description: string
  cover: string
  category: string
  createdAt: Date
  published: boolean
}

export function ProjectsTable({ projects }: { projects: Project[] }) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-170 text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Project
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Category
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {projects.map((project) => (
            <tr
              key={project.id}
              className="transition-colors hover:bg-muted/30"
            >
              <td className="px-4 py-3">
                <div className="flex min-w-80 items-center gap-3">
                  <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src={project.cover}
                      alt=""
                      fill
                      unoptimized
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">
                      {project.title}
                    </p>
                    <p className="mt-1 line-clamp-2 max-w-md text-xs leading-5 text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {project.category}
              </td>
              <td className="px-4 py-3">
                <Badge variant={project.published ? "default" : "secondary"}>
                  {project.published ? "Active" : "Hidden"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" })
                    )}
                    aria-label={`Edit ${project.title}`}
                    title="Edit project"
                  >
                    <IconPencil />
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    aria-label={
                      project.published
                        ? `Hide ${project.title}`
                        : `Publish ${project.title}`
                    }
                    title={
                      project.published ? "Hide project" : "Publish project"
                    }
                    onClick={() =>
                      startTransition(() => toggleProject(project.id))
                    }
                  >
                    {project.published ? <IconEye /> : <IconEyeOff />}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={pending}
                    aria-label={`Delete ${project.title}`}
                    title="Delete project"
                    onClick={() => {
                      if (window.confirm(`Delete “${project.title}”?`)) {
                        startTransition(() => deleteProject(project.id))
                      }
                    }}
                  >
                    <IconTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="px-4 py-10 text-center text-muted-foreground"
              >
                No projects yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
