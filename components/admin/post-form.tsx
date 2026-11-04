"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"

import { savePost } from "@/app/admin/actions"
import { CoverUpload } from "@/components/admin/cover-upload"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { normalizePostContent } from "@/lib/post-content"

type PostFormProps = {
  post?: {
    id: string
    title: string
    excerpt: string
    cover: string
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

export function PostForm({ post, error }: PostFormProps) {
  const initialTitle = post?.title ?? ""
  const initialExcerpt = post?.excerpt ?? ""
  const initialCover = post?.cover ?? ""
  const initialPublished = post?.published ?? false
  const initialContent = normalizePostContent(post?.content ?? "")
  const [title, setTitle] = useState(initialTitle)
  const [excerpt, setExcerpt] = useState(initialExcerpt)
  const [cover, setCover] = useState(post?.cover ?? "")
  const [content, setContent] = useState(initialContent)
  const [converting, setConverting] = useState(false)
  const [published, setPublished] = useState(post?.published ?? false)
  const changed =
    title !== initialTitle ||
    excerpt !== initialExcerpt ||
    cover !== initialCover ||
    content !== initialContent ||
    published !== initialPublished

  return (
    <form action={savePost} className="space-y-4">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="cover" value={cover} />

      <Card>
        <CardHeader>
          <CardTitle>Publish</CardTitle>
          <CardDescription>Choose post status, then save.</CardDescription>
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
          <CardTitle>Post information</CardTitle>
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
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="excerpt">Excerpt</FieldLabel>
              <Textarea
                id="excerpt"
                name="excerpt"
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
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
          <CardTitle>Cover</CardTitle>
          <CardDescription>
            Uploaded image is resized and converted to WebP before saving.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CoverUpload
            folder="posts"
            value={cover}
            onChange={setCover}
            onConvertingChange={setConverting}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>Write and format post content.</CardDescription>
        </CardHeader>
        <CardContent>
          <RichTextEditor
            name="content"
            initialValue={post?.content ?? ""}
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
