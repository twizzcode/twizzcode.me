"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  IconCheck,
  IconChevronDown,
  IconSearch,
  IconX,
} from "@tabler/icons-react"
import StackIcon, { type IconName } from "tech-stack-icons"

import { Input } from "@/components/ui/input"
import type { ProjectStack } from "@/lib/db/site-schema"
import { skills } from "@/lib/skills"
import { cn } from "@/lib/utils"

const MAX_STACK = 20

export function ProjectStackSelect({
  value,
  onChange,
}: {
  value: ProjectStack[]
  onChange: (value: ProjectStack[]) => void
}) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const dropdownRef = useRef<HTMLDetailsElement>(null)
  const selectedIcons = useMemo(
    () => new Set(value.map((item) => item.icon)),
    [value]
  )
  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return skills
      .filter(
        (skill) =>
          skill.name.toLowerCase().includes(normalizedQuery) ||
          skill.icon.includes(normalizedQuery)
      )
      .slice(0, 100)
  }, [query])

  useEffect(() => {
    if (!isOpen) return

    function closeDropdown(event: PointerEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.addEventListener("pointerdown", closeDropdown)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("pointerdown", closeDropdown)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [isOpen])

  function toggle(icon: string) {
    if (selectedIcons.has(icon)) {
      onChange(value.filter((item) => item.icon !== icon))
      setMessage("")
      return
    }

    if (value.length >= MAX_STACK) {
      setMessage(`Maximum ${MAX_STACK} tech stacks.`)
      return
    }

    const skill = skills.find((item) => item.icon === icon)
    if (!skill) return
    onChange([...value, { name: skill.name, icon: skill.icon }])
    setMessage("")
  }

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {value.map((item) => {
            const skill = skills.find((option) => option.icon === item.icon)
            return (
              <div
                key={item.icon}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
                  skill?.tone ?? "bg-muted text-foreground"
                )}
              >
                <StackIcon name={item.icon as IconName} className="size-4" />
                <span>{item.name}</span>
                <button
                  type="button"
                  onClick={() => toggle(item.icon)}
                  className="-mr-1 rounded-full p-0.5 hover:bg-background/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  aria-label={`Remove ${item.name}`}
                >
                  <IconX className="size-3.5" />
                </button>
              </div>
            )
          })}
        </div>
      )}

      <details ref={dropdownRef} open={isOpen} className="group relative">
        <summary
          onClick={(event) => {
            event.preventDefault()
            setIsOpen((open) => !open)
          }}
          className="flex h-9 cursor-pointer list-none items-center justify-between rounded-lg border border-input bg-background px-3 text-sm outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="truncate text-muted-foreground">
            {value.length > 0
              ? `${value.length} tech stacks selected`
              : "Select tech stack"}
          </span>
          <IconChevronDown className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="absolute z-30 mt-2 w-full rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg">
          <div className="relative mb-2">
            <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tech stack..."
              className="pl-8"
            />
          </div>
          <div className="max-h-64 space-y-1 overflow-y-auto">
            {filteredSkills.map((skill) => {
              const checked = selectedIcons.has(skill.icon)
              return (
                <button
                  key={skill.icon}
                  type="button"
                  onClick={() => toggle(skill.icon)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-muted"
                >
                  <StackIcon name={skill.icon} className="size-5" />
                  <span className="flex-1">{skill.name}</span>
                  <span
                    className={cn(
                      "flex size-4 items-center justify-center rounded border",
                      checked &&
                        "border-primary bg-primary text-primary-foreground"
                    )}
                  >
                    {checked && <IconCheck className="size-3" />}
                  </span>
                </button>
              )
            })}
            {filteredSkills.length === 0 && (
              <p className="p-4 text-center text-sm text-muted-foreground">
                No tech stack found.
              </p>
            )}
          </div>
        </div>
      </details>

      <p
        role={message ? "alert" : undefined}
        className={cn(
          "text-xs text-muted-foreground",
          message && "text-destructive"
        )}
      >
        {message || `Choose up to ${MAX_STACK} technologies.`}
      </p>
    </div>
  )
}
