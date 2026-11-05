"use client"

import Image from "next/image"
import Link from "next/link"
import { useTransition } from "react"
import {
  IconEye,
  IconEyeOff,
  IconPencil,
  IconSchool,
  IconTrash,
} from "@tabler/icons-react"

import {
  deleteEducation,
  deleteExperience,
  toggleEducation,
  toggleExperience,
} from "@/app/admin/actions"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Entry = {
  id: string
  institution: string
  role: string
  period: string
  image: string | null
  published: boolean
}

export function AboutEntriesTable({
  entries,
  type,
}: {
  entries: Entry[]
  type: "education" | "experience"
}) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-150 text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Entry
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
          {entries.map((entry) => (
            <tr key={entry.id} className="transition-colors hover:bg-muted/30">
              <td className="px-4 py-3">
                <div className="flex min-w-80 items-center gap-3">
                  <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
                    {entry.image ? (
                      <Image
                        src={entry.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    ) : (
                      <IconSchool
                        className="size-7 opacity-40"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">
                      {entry.institution}
                    </p>
                    <p className="mt-1 line-clamp-1 max-w-md text-xs text-muted-foreground">
                      {entry.role} · {entry.period}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={entry.published ? "default" : "secondary"}>
                  {entry.published ? "Active" : "Hidden"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Link
                    href={`/admin/about/${type}/${entry.id}`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" })
                    )}
                    aria-label={`Edit ${entry.institution}`}
                  >
                    <IconPencil />
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    aria-label={`${entry.published ? "Hide" : "Publish"} ${entry.institution}`}
                    onClick={() =>
                      startTransition(() =>
                        type === "education"
                          ? toggleEducation(entry.id)
                          : toggleExperience(entry.id)
                      )
                    }
                  >
                    {entry.published ? <IconEye /> : <IconEyeOff />}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={pending}
                    aria-label={`Delete ${entry.institution}`}
                    onClick={() => {
                      if (window.confirm(`Delete “${entry.institution}”?`)) {
                        startTransition(() =>
                          type === "education"
                            ? deleteEducation(entry.id)
                            : deleteExperience(entry.id)
                        )
                      }
                    }}
                  >
                    <IconTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {!entries.length && (
            <tr>
              <td
                colSpan={3}
                className="px-4 py-10 text-center text-muted-foreground"
              >
                No {type} entries yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
