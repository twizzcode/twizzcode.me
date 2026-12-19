"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import {
  IconAwardFilled,
  IconChevronDown,
  IconSearch,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import {
  achievementTypes,
  formatAchievementDate,
  type AchievementType,
} from "@/lib/achievements"

type Achievement = {
  id: string
  title: string
  type: AchievementType
  issuer: string
  date: string
  reference: string | null
  image: string | null
  tags: string[]
  description: string
}

function AchievementImage({
  achievement,
  priority = false,
  contain = false,
}: {
  achievement: Achievement
  priority?: boolean
  contain?: boolean
}) {
  if (achievement.image) {
    return (
      <Image
        src={achievement.image}
        alt={`${achievement.title} achievement`}
        fill
        priority={priority}
        unoptimized={
          contain ||
          !/^https:\/\/cdn\.twizzcode\.me\/achievements\/[^?#]+$/.test(
            achievement.image
          )
        }
        sizes={
          contain
            ? undefined
            : "(min-width: 1024px) 256px, (min-width: 416px) 384px, calc(100vw - 32px)"
        }
        className={
          contain
            ? "object-contain"
            : "object-cover brightness-60 grayscale dark:brightness-40"
        }
      />
    )
  }

  return (
    <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
      <IconAwardFilled className="size-16 opacity-40" aria-hidden="true" />
    </div>
  )
}

function AchievementCard({
  achievement,
  onSelect,
}: {
  achievement: Achievement
  onSelect: (achievement: Achievement) => void
}) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(achievement)}
        aria-label={`View ${achievement.title}`}
        className="absolute inset-0 z-40 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      />
      <div className="relative z-20 aspect-video w-full shrink-0 overflow-hidden bg-muted">
        <div className="absolute inset-0 z-10 bg-black/25" />
        <AchievementImage achievement={achievement} />
      </div>
      <CardHeader className="min-w-0">
        <Badge variant="secondary" className="absolute top-4 right-4 z-30">
          {achievement.type}
        </Badge>
        {achievement.reference && (
          <p className="truncate font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">
            {achievement.reference}
          </p>
        )}
        <CardTitle className="line-clamp-2" title={achievement.title}>
          {achievement.title}
        </CardTitle>
        <CardDescription className="line-clamp-1" title={achievement.issuer}>
          {achievement.issuer}
        </CardDescription>
      </CardHeader>
      <CardFooter className="relative z-30 mt-auto shrink-0 justify-end text-xs text-muted-foreground">
        <time dateTime={achievement.date} className="truncate">
          {formatAchievementDate(achievement.date)}
        </time>
      </CardFooter>
    </Card>
  )
}

export function AchievementsBrowser({
  achievements,
}: {
  achievements: Achievement[]
}) {
  const [query, setQuery] = useState("")
  const [type, setType] = useState<"all" | AchievementType>("all")
  const [selected, setSelected] = useState<Achievement | null>(null)
  const counts = useMemo(
    () =>
      Object.fromEntries(
        achievementTypes.map((item) => [
          item,
          achievements.filter((achievement) => achievement.type === item)
            .length,
        ])
      ) as Record<AchievementType, number>,
    [achievements]
  )
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return achievements.filter((achievement) => {
      const matchesType = type === "all" || achievement.type === type
      const matchesQuery =
        !normalizedQuery ||
        [
          achievement.title,
          achievement.issuer,
          achievement.reference,
          ...achievement.tags,
        ].some((value) => value?.toLowerCase().includes(normalizedQuery))
      return matchesType && matchesQuery
    })
  }, [achievements, query, type])

  return (
    <>
      <section>
        <div className="flex flex-col gap-3 sm:flex-row">
          <InputGroup className="h-10 flex-1">
            <InputGroupInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search achievements"
              placeholder="Search achievements..."
            />
            <InputGroupAddon>
              <IconSearch aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" className="h-10 gap-3 sm:w-52" />
              }
            >
              <span className="text-xs text-muted-foreground">
                {type === "all" ? achievements.length : counts[type]}
              </span>
              <span>{type === "all" ? "All Types" : type}</span>
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="sm:w-52">
              <DropdownMenuRadioGroup
                value={type}
                onValueChange={(value) =>
                  setType(value as "all" | AchievementType)
                }
              >
                <DropdownMenuRadioItem value="all">
                  <span className="w-5 text-xs text-muted-foreground">
                    {achievements.length}
                  </span>
                  All Types
                </DropdownMenuRadioItem>
                {achievementTypes.map((item) => (
                  <DropdownMenuRadioItem key={item} value={item}>
                    <span className="w-5 text-xs text-muted-foreground">
                      {counts[item]}
                    </span>
                    {item}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <div className="space-y-12 pt-5">
        {achievementTypes.map((achievementType) => {
          const items = filtered.filter(
            (achievement) => achievement.type === achievementType
          )
          if (items.length === 0) return null

          return (
            <section key={achievementType} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold tracking-tight">
                  {achievementType}
                </h2>
                <Badge variant="secondary">{items.length}</Badge>
              </div>
              <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                    onSelect={setSelected}
                  />
                ))}
              </div>
            </section>
          )
        })}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">No achievements found.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try another search or type.
            </p>
          </div>
        )}
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        {selected && (
          <DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 duration-300 sm:max-w-4xl md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:overflow-hidden">
            <div className="flex min-h-64 items-center bg-muted/30 p-4 md:min-h-[28rem]">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-background shadow-sm">
                <AchievementImage achievement={selected} priority contain />
              </div>
            </div>
            <div className="flex min-w-0 flex-col">
              <DialogHeader className="p-6 pr-14">
                {selected.reference && (
                  <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {selected.reference}
                  </p>
                )}
                <DialogTitle className="text-xl leading-tight sm:text-2xl">
                  {selected.title}
                </DialogTitle>
                <DialogDescription>{selected.issuer}</DialogDescription>
              </DialogHeader>
              <Separator />
              <div className="space-y-5 p-6">
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="leading-7 text-muted-foreground">
                  {selected.description}
                </p>
                <time
                  dateTime={selected.date}
                  className="text-xs text-muted-foreground"
                >
                  {formatAchievementDate(selected.date)}
                </time>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}
