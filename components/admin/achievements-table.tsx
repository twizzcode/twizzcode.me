"use client"

import Image from "next/image"
import Link from "next/link"
import { useTransition } from "react"
import {
  IconAwardFilled,
  IconEye,
  IconEyeOff,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react"

import { deleteAchievement, toggleAchievement } from "@/app/admin/actions"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { formatAchievementDate, type AchievementType } from "@/lib/achievements"
import { cn } from "@/lib/utils"

type Achievement = {
  id: string
  title: string
  type: AchievementType
  issuer: string
  date: string
  image: string | null
  published: boolean
}

export function AchievementsTable({
  achievements,
}: {
  achievements: Achievement[]
}) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-170 text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Achievement
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Type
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
          {achievements.map((achievement) => (
            <tr
              key={achievement.id}
              className="transition-colors hover:bg-muted/30"
            >
              <td className="px-4 py-3">
                <div className="flex min-w-80 items-center gap-3">
                  <div className="relative flex aspect-video w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
                    {achievement.image ? (
                      <Image
                        src={achievement.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="96px"
                        className="object-contain p-1"
                      />
                    ) : (
                      <IconAwardFilled
                        className="size-8 opacity-40"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">
                      {achievement.title}
                    </p>
                    <p className="mt-1 line-clamp-1 max-w-md text-xs text-muted-foreground">
                      {achievement.issuer} ·{" "}
                      {formatAchievementDate(achievement.date)}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {achievement.type}
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant={achievement.published ? "default" : "secondary"}
                >
                  {achievement.published ? "Active" : "Hidden"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Link
                    href={`/admin/achievements/${achievement.id}`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" })
                    )}
                    aria-label={`Edit ${achievement.title}`}
                    title="Edit achievement"
                  >
                    <IconPencil />
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    aria-label={
                      achievement.published
                        ? `Hide ${achievement.title}`
                        : `Publish ${achievement.title}`
                    }
                    title={
                      achievement.published
                        ? "Hide achievement"
                        : "Publish achievement"
                    }
                    onClick={() =>
                      startTransition(() => toggleAchievement(achievement.id))
                    }
                  >
                    {achievement.published ? <IconEye /> : <IconEyeOff />}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={pending}
                    aria-label={`Delete ${achievement.title}`}
                    title="Delete achievement"
                    onClick={() => {
                      if (window.confirm(`Delete “${achievement.title}”?`)) {
                        startTransition(() => deleteAchievement(achievement.id))
                      }
                    }}
                  >
                    <IconTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {achievements.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="px-4 py-10 text-center text-muted-foreground"
              >
                No achievements yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
