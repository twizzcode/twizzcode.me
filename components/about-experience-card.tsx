"use client"

import Image from "next/image"
import { IconBuildingCommunity, IconChevronDown } from "@tabler/icons-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

type Experience = {
  institution: string
  role: string
  period: string
  location: string
  image: string | null
  details: string | null
}

export function AboutExperienceCard({ entry }: { entry: Experience }) {
  return (
    <Collapsible
      defaultOpen
      className="overflow-hidden rounded-xl bg-card text-sm text-card-foreground ring-1 ring-foreground/10"
    >
      <CollapsibleTrigger className="group/trigger flex w-full items-center gap-4 p-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:gap-5 sm:p-5">
        <div className="relative flex size-16 shrink-0 items-center justify-center sm:size-18">
          {entry.image ? (
            <Image
              src={entry.image}
              fill
              sizes="72px"
              alt={`${entry.institution} logo`}
              className="object-contain"
              unoptimized
            />
          ) : (
            <IconBuildingCommunity
              className="size-10 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <h5 className="text-base font-semibold sm:text-lg">
            {entry.institution}
          </h5>
          <p className="text-muted-foreground">{entry.role}</p>
          <p className="text-muted-foreground">
            {entry.period} <span className="mx-1 text-border">•</span>{" "}
            {entry.location}
          </p>
        </div>
        <IconChevronDown
          className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[panel-open]/trigger:rotate-180"
          aria-hidden="true"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
        <div className="mx-4 border-t pt-4 pb-5 text-sm leading-6 text-muted-foreground sm:mr-5 sm:ml-27 sm:pb-6">
          {entry.details}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
