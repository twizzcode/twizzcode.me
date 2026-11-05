"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"

import { saveEducation, saveExperience } from "@/app/admin/actions"
import { CoverUpload } from "@/components/admin/cover-upload"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

type AboutEntry = {
  id: string
  institution: string
  role: string
  period: string
  location: string
  image: string | null
  sortOrder: number
  published: boolean
}

type Education = AboutEntry & { extra: string | null }
type Experience = AboutEntry & { details: string }

function SaveButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={disabled || pending}>
      Save
    </Button>
  )
}

function AboutEntryForm({
  type,
  entry,
  error,
}: {
  type: "education" | "experience"
  entry?: Education | Experience
  error?: string
}) {
  const [image, setImage] = useState(entry?.image ?? "")
  const [published, setPublished] = useState(entry?.published ?? false)
  const [converting, setConverting] = useState(false)

  return (
    <form
      action={type === "education" ? saveEducation : saveExperience}
      className="space-y-4"
    >
      {entry && <input type="hidden" name="id" value={entry.id} />}
      <input type="hidden" name="image" value={image} />

      <Card>
        <CardHeader>
          <CardTitle>Publish</CardTitle>
          <CardDescription>Choose visibility, then save.</CardDescription>
          <CardAction className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="published" className="text-sm font-medium">
                {published ? "Published" : "Draft"}
              </label>
              <Switch
                id="published"
                name="published"
                checked={published}
                onCheckedChange={setPublished}
                value="on"
                uncheckedValue="off"
              />
            </div>
            <SaveButton disabled={converting} />
          </CardAction>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {type === "education" ? "Education" : "Experience"} information
          </CardTitle>
          <CardDescription>
            {type === "education"
              ? "Shown as a static education card."
              : "Details become collapsible on the public page."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="institution">
                {type === "education" ? "Institution" : "Organization"}
              </FieldLabel>
              <Input
                id="institution"
                name="institution"
                defaultValue={entry?.institution}
                maxLength={200}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="role">
                {type === "education"
                  ? "Program or degree"
                  : "Role or position"}
              </FieldLabel>
              <Input
                id="role"
                name="role"
                defaultValue={entry?.role}
                maxLength={300}
                required
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="period">Period</FieldLabel>
                <Input
                  id="period"
                  name="period"
                  defaultValue={entry?.period}
                  maxLength={100}
                  placeholder="2024 – Present"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="sortOrder">Sort order</FieldLabel>
                <Input
                  id="sortOrder"
                  name="sortOrder"
                  type="number"
                  defaultValue={entry?.sortOrder ?? 0}
                  min={-10000}
                  max={10000}
                  step={1}
                  required
                />
                <FieldDescription>Lower numbers appear first.</FieldDescription>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="location">Location</FieldLabel>
              <Input
                id="location"
                name="location"
                defaultValue={entry?.location}
                maxLength={200}
                placeholder="Semarang, Central Java, Indonesia 🇮🇩"
                required
              />
            </Field>
            {type === "education" ? (
              <Field>
                <FieldLabel htmlFor="extra">
                  Grade or extra information
                </FieldLabel>
                <Input
                  id="extra"
                  name="extra"
                  defaultValue={(entry as Education | undefined)?.extra ?? ""}
                  maxLength={200}
                  placeholder="GPA: 3.95/4.00"
                />
              </Field>
            ) : (
              <Field>
                <FieldLabel htmlFor="details">Details</FieldLabel>
                <Textarea
                  id="details"
                  name="details"
                  defaultValue={
                    (entry as Experience | undefined)?.details ?? ""
                  }
                  maxLength={3000}
                  rows={7}
                  required
                />
                <FieldDescription>
                  Shown inside collapsible content on public About page.
                </FieldDescription>
              </Field>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Logo</CardTitle>
          <CardDescription>
            Optional institution or organization logo.
          </CardDescription>
          {image && (
            <CardAction>
              <Button
                type="button"
                variant="outline"
                onClick={() => setImage("")}
              >
                Remove logo
              </Button>
            </CardAction>
          )}
        </CardHeader>
        <CardContent>
          <CoverUpload
            folder="about"
            value={image}
            onChange={setImage}
            onConvertingChange={setConverting}
            required={false}
            contain
          />
        </CardContent>
      </Card>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  )
}

export function EducationForm(props: { entry?: Education; error?: string }) {
  return <AboutEntryForm type="education" {...props} />
}

export function ExperienceForm(props: { entry?: Experience; error?: string }) {
  return <AboutEntryForm type="experience" {...props} />
}
