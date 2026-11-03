"use client"

import { useEffect, useMemo, useRef, useState, useTransition } from "react"
import { IconCheck, IconChevronDown, IconSearch } from "@tabler/icons-react"
import StackIcon from "tech-stack-icons"

import { saveSkills } from "@/app/admin/actions"
import { Input } from "@/components/ui/input"
import { skills } from "@/lib/skills"
import { cn } from "@/lib/utils"

export function SkillsForm({ selected }: { selected: string[] }) {
  const [query, setQuery] = useState("")
  const [selectedSkills, setSelectedSkills] = useState(selected)
  const [message, setMessage] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const dropdownRef = useRef<HTMLDetailsElement>(null)
  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const matches = skills.filter(
      (skill) =>
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.icon.includes(normalizedQuery)
    )

    return matches.slice(0, 100)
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
    const next = selectedSkills.includes(icon)
      ? selectedSkills.filter((item) => item !== icon)
      : [...selectedSkills, icon]

    if (next.length === 0) {
      setMessage("At least one skill must remain selected.")
      return
    }

    const previous = selectedSkills
    setSelectedSkills(next)
    setMessage("")
    startTransition(async () => {
      const result = await saveSkills(next)
      if (result.error) setSelectedSkills(previous)
      setMessage(result.message)
    })
  }

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label className="text-sm font-medium">Skills</label>
          <span
            aria-live="polite"
            className={cn(
              "text-xs text-muted-foreground",
              message.startsWith("At least") && "text-destructive"
            )}
          >
            {isPending ? "Saving..." : message}
          </span>
        </div>
        <details ref={dropdownRef} open={isOpen} className="group relative">
          <summary
            onClick={(event) => {
              event.preventDefault()
              setIsOpen((open) => !open)
            }}
            className="flex h-9 cursor-pointer list-none items-center justify-between rounded-lg border border-input bg-background px-3 text-sm outline-none hover:bg-muted"
          >
            <span className="truncate text-muted-foreground">
              {selectedSkills.length} of {skills.length} skills selected
            </span>
            <IconChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <div className="absolute z-30 mt-2 w-full rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg">
            <div className="relative mb-2">
              <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills..."
                className="pl-8"
              />
            </div>
            <div className="max-h-64 space-y-1 overflow-y-auto">
              {filteredSkills.map((skill) => {
                const checked = selectedSkills.includes(skill.icon)
                return (
                  <button
                    key={skill.icon}
                    type="button"
                    onClick={() => toggle(skill.icon)}
                    disabled={isPending}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-muted disabled:cursor-wait disabled:opacity-60"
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
                  No skills found.
                </p>
              )}
            </div>
          </div>
        </details>
      </div>
    </div>
  )
}
