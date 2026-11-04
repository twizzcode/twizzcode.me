"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"

import { saveProject } from "@/app/admin/actions"
import { CoverUpload } from "@/components/admin/cover-upload"
import { ProjectStackSelect } from "@/components/admin/project-stack-select"
import { RichTextEditor } from "@/components/editor/rich-text-editor"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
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
import { normalizePostContent } from "@/lib/post-content"
import type { ProjectStack } from "@/lib/db/site-schema"

type ProjectFormProps = {
  project?: {
    id: string
    title: string
    description: string
    category: string
    type: string
    cover: string
    liveUrl: string
    sourceUrl: string
    stack: ProjectStack[]
    content: string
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

const projectTypes = ["Web", "Mobile", "UI/UX"]
const projectCategories = [
  "Personal Project",
  "Freelance",
  "Internship",
  "Competition",
]

export function ProjectForm({ project, error }: ProjectFormProps) {
  const initial = {
    title: project?.title ?? "",
    description: project?.description ?? "",
    category: project?.category ?? "",
    type: project?.type ?? "",
    cover: project?.cover ?? "",
    liveUrl: project?.liveUrl ?? "",
    sourceUrl: project?.sourceUrl ?? "",
    stack: project?.stack ?? [],
    content: normalizePostContent(project?.content ?? ""),
    published: project?.published ?? false,
  }
  const [title, setTitle] = useState(initial.title)
  const [description, setDescription] = useState(initial.description)
  const [category, setCategory] = useState(initial.category)
  const [type, setType] = useState(initial.type)
  const [cover, setCover] = useState(initial.cover)
  const [liveUrl, setLiveUrl] = useState(initial.liveUrl)
  const [sourceUrl, setSourceUrl] = useState(initial.sourceUrl)
  const [stack, setStack] = useState(initial.stack)
  const [content, setContent] = useState(initial.content)
  const [published, setPublished] = useState(initial.published)
  const [converting, setConverting] = useState(false)
  const changed =
    title !== initial.title ||
    description !== initial.description ||
    category !== initial.category ||
    type !== initial.type ||
    cover !== initial.cover ||
    liveUrl !== initial.liveUrl ||
    sourceUrl !== initial.sourceUrl ||
    JSON.stringify(stack) !== JSON.stringify(initial.stack) ||
    content !== initial.content ||
    published !== initial.published

  return (
    <form action={saveProject} className="space-y-4">
      {project && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="cover" value={cover} />
      <input type="hidden" name="stack" value={JSON.stringify(stack)} />

      <Card>
        <CardHeader>
          <CardTitle>Publish</CardTitle>
          <CardDescription>Choose project status, then save.</CardDescription>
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
            <SaveButton disabled={!changed || converting || !cover} />
          </CardAction>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project information</CardTitle>
          <CardDescription>
            Slug is generated automatically from title.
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
            <Field>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Textarea
                id="description"
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={300}
                rows={3}
                required
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Classification</CardTitle>
          <CardDescription>
            Choose project type and category used by public filters.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="type">Type</FieldLabel>
              <input type="hidden" name="type" value={type} />
              <Select
                value={type || null}
                onValueChange={(value) => setType(value ?? "")}
              >
                <SelectTrigger id="type" className="h-9 w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent align="start">
                  {projectTypes.includes(type) || !type ? null : (
                    <SelectItem value={type}>{type}</SelectItem>
                  )}
                  {projectTypes.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="category">Category</FieldLabel>
              <input type="hidden" name="category" value={category} />
              <Select
                value={category || null}
                onValueChange={(value) => setCategory(value ?? "")}
              >
                <SelectTrigger id="category" className="h-9 w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent align="start">
                  {projectCategories.includes(category) || !category ? null : (
                    <SelectItem value={category}>{category}</SelectItem>
                  )}
                  {projectCategories.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project links</CardTitle>
          <CardDescription>
            Add links to live project and source repository.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="liveUrl">Live URL</FieldLabel>
                <Input
                  id="liveUrl"
                  name="liveUrl"
                  type="url"
                  value={liveUrl}
                  onChange={(event) => setLiveUrl(event.target.value)}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="sourceUrl">Source URL</FieldLabel>
                <Input
                  id="sourceUrl"
                  name="sourceUrl"
                  type="url"
                  value={sourceUrl}
                  onChange={(event) => setSourceUrl(event.target.value)}
                  required
                />
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cover</CardTitle>
          <CardDescription>
            Uploaded image is resized and converted to WebP before saving.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CoverUpload
            folder="projects"
            value={cover}
            onChange={setCover}
            onConvertingChange={setConverting}
          />
        </CardContent>
      </Card>

      <Card className="overflow-visible">
        <CardHeader>
          <CardTitle>Tech stack</CardTitle>
          <CardDescription>
            Search and select technologies used by this project.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProjectStackSelect value={stack} onChange={setStack} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>
            Write project overview, features, and details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RichTextEditor
            name="content"
            initialValue={project?.content ?? ""}
            onChange={setContent}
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
