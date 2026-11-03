"use client"

import { useActionState } from "react"

import { saveContacts } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const initialState: { message: string; error?: boolean } = { message: "" }

type Contacts = {
  instagram: string
  tiktok: string
  email: string
  github: string
  linkedin: string
}

export function ContactForm({ contacts }: { contacts: Contacts }) {
  const [state, action, pending] = useActionState(saveContacts, initialState)

  return (
    <form action={action}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="instagram">Instagram</FieldLabel>
          <Input
            id="instagram"
            name="instagram"
            type="url"
            defaultValue={contacts.instagram}
            placeholder="https://instagram.com/username"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="tiktok">TikTok</FieldLabel>
          <Input
            id="tiktok"
            name="tiktok"
            type="url"
            defaultValue={contacts.tiktok}
            placeholder="https://tiktok.com/@username"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={contacts.email}
            placeholder="name@example.com"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="github">GitHub</FieldLabel>
          <Input
            id="github"
            name="github"
            type="url"
            defaultValue={contacts.github}
            placeholder="https://github.com/username"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="linkedin">LinkedIn</FieldLabel>
          <Input
            id="linkedin"
            name="linkedin"
            type="url"
            defaultValue={contacts.linkedin}
            placeholder="https://linkedin.com/in/username"
            required
          />
        </Field>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save contacts"}
          </Button>
          {state.message && (
            <p
              aria-live="polite"
              className={cn(
                "text-sm",
                state.error ? "text-destructive" : "text-muted-foreground"
              )}
            >
              {state.message}
            </p>
          )}
        </div>
      </FieldGroup>
    </form>
  )
}
