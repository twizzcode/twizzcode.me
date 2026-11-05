import { auth } from "@/lib/auth"
import { uploadWebp } from "@/lib/r2"

export const runtime = "nodejs"

const folders = new Set(["posts", "projects", "achievements", "about"])

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 })
  }

  const session = await auth.api.getSession({ headers: request.headers })
  if (session?.user.role !== "admin") {
    return Response.json({ error: "Unauthorized." }, { status: 401 })
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (!Number.isSafeInteger(contentLength) || contentLength <= 0) {
    return Response.json({ error: "Upload size is required." }, { status: 411 })
  }
  if (contentLength > 1_600_000) {
    return Response.json({ error: "Upload is too large." }, { status: 413 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return Response.json({ error: "Invalid upload body." }, { status: 400 })
  }
  const file = formData.get("file")
  const folder = String(formData.get("folder") ?? "")
  if (!(file instanceof File) || !folders.has(folder)) {
    return Response.json({ error: "Invalid upload." }, { status: 400 })
  }

  try {
    const url = await uploadWebp(
      folder as "posts" | "projects" | "achievements" | "about",
      file
    )
    return Response.json({ url })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed."
    const configurationError = message.startsWith("R2 configuration missing:")
    if (!configurationError) console.error("R2 upload failed", error)
    return Response.json(
      { error: configurationError ? message : "Could not upload image to R2." },
      { status: configurationError ? 503 : 502 }
    )
  }
}
