"use client"

import NextLink, { useLinkStatus } from "next/link"
import type { ComponentProps } from "react"
import { createPortal } from "react-dom"

function NavigationProgress() {
  const { pending } = useLinkStatus()

  if (!pending) return null

  return createPortal(
    <span
      className="route-progress-container pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-primary/15"
      role="progressbar"
      aria-label="Loading page"
    >
      <span className="route-progress block h-full w-full bg-primary" />
    </span>,
    document.body
  )
}

export default function Link({
  children,
  ...props
}: ComponentProps<typeof NextLink>) {
  return (
    <NextLink {...props}>
      {children}
      <NavigationProgress />
    </NextLink>
  )
}
