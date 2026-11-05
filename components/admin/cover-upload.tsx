"use client"

import Image from "next/image"
import { useState } from "react"
import { IconPhoto } from "@tabler/icons-react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const MAX_SOURCE_SIZE = 10 * 1024 * 1024
const MAX_WEBP_SIZE = 1_500_000
const MAX_DIMENSION = 1920
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
])

function canvasToWebp(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob?.type === "image/webp") resolve(blob)
        else reject(new Error("Browser does not support WebP conversion."))
      },
      "image/webp",
      quality
    )
  })
}

async function convertCover(file: File) {
  if (!ALLOWED_IMAGE_TYPES.has(file.type))
    throw new Error("Use JPEG, PNG, WebP, or AVIF.")
  if (file.size > MAX_SOURCE_SIZE)
    throw new Error("Source image must be 10 MB or smaller.")

  const image = await createImageBitmap(file)
  const scale = Math.min(1, MAX_DIMENSION / Math.max(image.width, image.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(image.width * scale))
  canvas.height = Math.max(1, Math.round(image.height * scale))
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Could not prepare image conversion.")
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  // ponytail: Temporary DB data URL caps output at 1.5 MB; replace return value with R2 upload URL when credentials exist.
  for (const quality of [0.82, 0.68, 0.5]) {
    const webp = await canvasToWebp(canvas, quality)
    if (webp.size <= MAX_WEBP_SIZE) return webp
  }
  throw new Error("Converted image is still too large. Use a smaller image.")
}

export function CoverUpload({
  value,
  onChange,
  onConvertingChange,
  required = true,
  contain = false,
  folder,
}: {
  value: string
  onChange: (value: string) => void
  onConvertingChange: (converting: boolean) => void
  required?: boolean
  contain?: boolean
  folder: "posts" | "projects" | "achievements" | "about"
}) {
  const [error, setError] = useState("")
  const [converting, setConverting] = useState(false)

  function setConversionState(value: boolean) {
    setConverting(value)
    onConvertingChange(value)
  }

  return (
    <div className="space-y-4">
      {value ? (
        <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
          <Image
            src={value}
            alt="Cover preview"
            fill
            unoptimized
            className={contain ? "object-contain p-3" : "object-cover"}
          />
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed bg-muted/30 text-muted-foreground">
          <IconPhoto className="size-10" aria-hidden="true" />
        </div>
      )}
      <Field>
        <FieldLabel htmlFor="cover-file">Upload image</FieldLabel>
        <Input
          id="cover-file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          required={required && !value}
          disabled={converting}
          onChange={async (event) => {
            const file = event.target.files?.[0]
            if (!file) return
            setConversionState(true)
            setError("")
            try {
              const webp = await convertCover(file)
              const formData = new FormData()
              formData.set("file", webp, "image.webp")
              formData.set("folder", folder)
              const response = await fetch("/api/admin/uploads", {
                method: "POST",
                body: formData,
              })
              const result = (await response.json()) as {
                url?: string
                error?: string
              }
              if (!response.ok || !result.url) {
                throw new Error(result.error || "Image upload failed.")
              }
              onChange(result.url)
            } catch (conversionError) {
              setError(
                conversionError instanceof Error
                  ? conversionError.message
                  : "Image conversion failed."
              )
              event.target.value = ""
            } finally {
              setConversionState(false)
            }
          }}
        />
        <FieldDescription>
          {converting
            ? "Converting and uploading to R2..."
            : "JPEG, PNG, WebP, or AVIF. Converted WebP is stored in R2."}
        </FieldDescription>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </Field>
    </div>
  )
}
