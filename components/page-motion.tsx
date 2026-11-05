"use client"

import { useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"

export function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    const elements = [...root.querySelectorAll("section, [data-slot='card']")]
    if (
      !elements.length ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) =>
        element.classList.add("scroll-reveal-visible")
      )
      return
    }

    elements.forEach((element) => element.classList.add("scroll-reveal"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("scroll-reveal-visible")
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px" }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div key={pathname} ref={ref} className="route-enter">
      {children}
    </div>
  )
}
