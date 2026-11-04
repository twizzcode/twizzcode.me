"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"

import { saveAchievement } from "@/app/admin/actions"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { achievementTypes, type AchievementType } from "@/lib/achievements"

type AchievementFormProps = {
  achievement?: {
    id: string
    title: string
    type: AchievementType
    issuer: string
    date: string
    reference: string | null
    image: string | null
    tags: string[]
    description: string
    published: boolean
  }
  error?: string
}

function SaveButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={disabled || pending}>
      Save
    </Button>
  )
}

export function AchievementForm({ achievement, error }: AchievementFormProps) {
  const initialType: AchievementType | "" = achievement?.type ?? ""
  const initial = {
    title: achievement?.title ?? "",
    type: initialType,
    issuer: achievement?.issuer ?? "",
    date: achievement?.date ?? "",
    reference: achievement?.reference ?? "",
    image: achievement?.image ?? "",
    tags: achievement?.tags.join(", ") ?? "",
    description: achievement?.description ?? "",
    published: achievement?.published ?? false,
  }
  const [title, setTitle] = useState(initial.title)
  const [type, setType] = useState<AchievementType | "">(initial.type)
  const [issuer, setIssuer] = useState(initial.issuer)
  const [date, setDate] = useState(initial.date)
  const [reference, setReference] = useState(initial.reference)
  const [image, setImage] = useState(initial.image)
  const [tags, setTags] = useState(initial.tags)
  const [description, setDescription] = useState(initial.description)
  const [published, setPublished] = useState(initial.published)
  const [converting, setConverting] = useState(false)
  const changed =
    title !== initial.title ||
    type !== initial.type ||
    issuer !== initial.issuer ||
    date !== initial.date ||
    reference !== initial.reference ||
    image !== initial.image ||
    tags !== initial.tags ||
    description !== initial.description ||
    published !== initial.published

  return (
    <form action={saveAchievement} className="space-y-4">
      {achievement && <input type="hidden" name="id" value={achievement.id} />}
      <input type="hidden" name="image" value={image} />

      <Card>
        <CardHeader>
          <CardTitle>Publish</CardTitle>
          <CardDescription>
            Choose achievement status, then save.
          </CardDescription>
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
            <SaveButton disabled={!changed || converting} />
          </CardAction>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Achievement information</CardTitle>
          <CardDescription>
            Add title, issuer, date, and optional reference number.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Input
                id="title"
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={200}
                required
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="issuer">Issuer</FieldLabel>
                <Input
                  id="issuer"
                  name="issuer"
                  value={issuer}
                  onChange={(event) => setIssuer(event.target.value)}
                  maxLength={200}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="date">Date</FieldLabel>
                <Input
                  id="date"
                  name="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  maxLength={100}
                  placeholder="25 May 2025"
                  required
                />
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="reference">Reference</FieldLabel>
              <Input
                id="reference"
                name="reference"
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                maxLength={200}
                placeholder="Optional certificate or award number"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Classification</CardTitle>
          <CardDescription>
            Type and tags are used by public filters and search.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="type">Type</FieldLabel>
              <input type="hidden" name="type" value={type} />
              <Select
                value={type || null}
                onValueChange={(value) =>
                  setType((value as AchievementType | null) ?? "")
                }
              >
                <SelectTrigger id="type" className="h-9 w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent align="start">
                  {achievementTypes.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="tags">Tags</FieldLabel>
              <Input
                id="tags"
                name="tags"
                value={tags}
                onChange={(event) => setTags(event.target.value)}
                placeholder="Competition, Artificial Intelligence, Sustainability"
              />
              <FieldDescription>Separate tags with commas.</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image</CardTitle>
          <CardDescription>
            Optional image is resized and converted to WebP before saving.
          </CardDescription>
          {image && (
            <CardAction>
              <Button
                type="button"
                variant="outline"
                onClick={() => setImage("")}
              >
                Remove image
              </Button>
            </CardAction>
          )}
        </CardHeader>
        <CardContent>
          <CoverUpload
            folder="achievements"
            value={image}
            onChange={setImage}
            onConvertingChange={setConverting}
            required={false}
            contain
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
          <CardDescription>
            Explain achievement and relevant context.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <Textarea
              id="description"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={2000}
              rows={7}
              required
            />
          </Field>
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
