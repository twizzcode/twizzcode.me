"use client"

import React from "react"

import { Spotlight } from "@/components/ui/spotlight"

type PageSpotlightProps = {
  title?: React.ReactNode
  description?: React.ReactNode
  showSpotlight?: boolean
}

export default function PageSpotlight({
  title,
  description,
  showSpotlight = true,
}: PageSpotlightProps) {
  const resolvedTitle = title ?? "title"
  const resolvedDescription = description ?? "description"

  return (
    <div className="relative isolate">
      {showSpotlight && (
        <div
          className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <Spotlight
            className="-top-10 left-0 text-zinc-500 md:left-32 dark:text-white"
            fill="currentColor"
          />
        </div>
      )}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl items-center justify-center px-6 pt-24 pb-8 sm:px-8 sm:pb-8 md:pt-30">
        <div className="max-w-xl space-y-4 text-center sm:space-y-5">
          <h1 className="bg-gradient-to-b from-zinc-900 to-zinc-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl md:text-5xl dark:from-zinc-100 dark:to-zinc-500">
            {resolvedTitle}
          </h1>
          <p className="mx-auto max-w-lg text-base leading-7 font-normal text-zinc-600 md:text-base dark:text-zinc-300">
            {resolvedDescription}
          </p>
        </div>
      </div>
    </div>
  )
}
