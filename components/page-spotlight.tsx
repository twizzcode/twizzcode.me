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
    <div>
      {showSpotlight && (
        <Spotlight
          className="top-32 left-0 z-1 text-zinc-500 md:-top-8 md:left-40 dark:text-white"
          fill="currentColor"
        />
      )}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl items-center justify-center px-6 pb-8 sm:px-8 sm:pb-8 md:pt-30">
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
