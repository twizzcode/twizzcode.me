"use client"

import { useActionState } from "react"

import { saveAnalyticsWebsite } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const initialState: { message: string; error?: boolean } = { message: "" }

export function AnalyticsForm() {
  const [state, action, pending] = useActionState(
    saveAnalyticsWebsite,
    initialState
  )

  return (
    <form action={action}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="tag">Google tag</FieldLabel>
          <Textarea
            id="tag"
            name="tag"
            rows={6}
            placeholder={"Paste G-LNDBPYJ3T8 or the complete <script> snippet"}
            required
          />
          <FieldDescription>
            Measurement ID is extracted automatically. Submit an existing tag
            again to refresh its GA4 connection.
          </FieldDescription>
        </Field>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={pending}>
            {pending ? "Connecting..." : "Connect tag"}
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
