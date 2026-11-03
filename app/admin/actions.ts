"use server"

import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { eq, like } from "drizzle-orm"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  posts,
  projects,
  siteSettings,
  type ProjectStack,
} from "@/lib/db/site-schema"
import { defaultSiteSettings } from "@/lib/site-settings"
import { skills } from "@/lib/skills"
import { slugifyPostTitle } from "@/lib/posts"
import { validPostContent } from "@/lib/post-content"

export type SettingsActionState = { message: string; error?: boolean }

async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user.role !== "admin") throw new Error("Unauthorized")
}

export async function saveSkills(
  selectedSkills: string[]
): Promise<SettingsActionState> {
  await requireAdmin()

  const allowed = new Set<string>(skills.map((skill) => skill.icon))
  const selected = [...new Set(selectedSkills)].filter((skill) =>
    allowed.has(skill)
  )

  if (selected.length === 0) {
    return { message: "Select at least one skill.", error: true }
  }

  await db
    .insert(siteSettings)
    .values({ ...defaultSiteSettings, skills: selected })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: { skills: selected, updatedAt: new Date() },
    })

  revalidatePath("/")
  revalidatePath("/admin")
  return { message: "Skills saved." }
}

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim()
}

function validWebUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

function postInput(formData: FormData) {
  return {
    title: field(formData, "title"),
    excerpt: field(formData, "excerpt"),
    cover: field(formData, "cover"),
    content: field(formData, "content"),
    published: formData.get("published") === "on",
  }
}

function validatePost(post: ReturnType<typeof postInput>) {
  if (!post.title || !post.excerpt) return "Complete all required fields."
  if (!validPostContent(post.content)) return "Write some post content."
  const webpDataUrl = /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(
    post.cover
  )
  if (!webpDataUrl && !validWebUrl(post.cover))
    return "Upload a valid cover image."
  if (post.cover.length > 2_100_000) return "Cover image is too large."
}

async function uniquePostSlug(title: string, id: string) {
  const base = slugifyPostTitle(title)
  const matches = await db
    .select({ id: posts.id, slug: posts.slug })
    .from(posts)
    .where(like(posts.slug, `${base}%`))
  const used = new Set(
    matches.filter((post) => post.id !== id).map((post) => post.slug)
  )
  if (!used.has(base)) return base

  let suffix = 2
  while (used.has(`${base}-${suffix}`)) suffix++
  return `${base}-${suffix}`
}

async function uniqueProjectSlug(title: string, id: string) {
  const base = slugifyPostTitle(title)
  const matches = await db
    .select({ id: projects.id, slug: projects.slug })
    .from(projects)
    .where(like(projects.slug, `${base}%`))
  const used = new Set(
    matches
      .filter((project) => project.id !== id)
      .map((project) => project.slug)
  )
  if (!used.has(base)) return base

  let suffix = 2
  while (used.has(`${base}-${suffix}`)) suffix++
  return `${base}-${suffix}`
}

function projectInput(formData: FormData) {
  let stack: ProjectStack[] = []
  try {
    const parsed = JSON.parse(field(formData, "stack")) as unknown
    if (Array.isArray(parsed)) stack = parsed as ProjectStack[]
  } catch {
    // Validation below handles invalid JSON.
  }

  return {
    title: field(formData, "title"),
    description: field(formData, "description"),
    category: field(formData, "category"),
    type: field(formData, "type"),
    cover: field(formData, "cover"),
    liveUrl: field(formData, "liveUrl"),
    sourceUrl: field(formData, "sourceUrl"),
    stack,
    content: field(formData, "content"),
    published: formData.get("published") === "on",
  }
}

function validateProject(project: ReturnType<typeof projectInput>) {
  if (
    !project.title ||
    !project.description ||
    !project.category ||
    !project.type
  ) {
    return "Complete all required fields."
  }
  if (
    project.title.length > 200 ||
    project.description.length > 300 ||
    project.category.length > 100 ||
    project.type.length > 100
  ) {
    return "Project information is too long."
  }
  if (!validPostContent(project.content)) return "Write some project content."
  const webpDataUrl = /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(
    project.cover
  )
  if (!webpDataUrl && !validWebUrl(project.cover))
    return "Upload a valid cover image."
  if (project.cover.length > 2_100_000) return "Cover image is too large."
  if (!validWebUrl(project.liveUrl) || !validWebUrl(project.sourceUrl)) {
    return "Enter complete http(s) project links."
  }
  if (project.liveUrl.length > 2_000 || project.sourceUrl.length > 2_000) {
    return "Project links are too long."
  }
  if (
    project.stack.length === 0 ||
    project.stack.length > 20 ||
    project.stack.some(
      (item) =>
        !item ||
        typeof item.name !== "string" ||
        typeof item.icon !== "string" ||
        !item.name.trim() ||
        !item.icon.trim() ||
        item.name.length > 100 ||
        item.icon.length > 100
    )
  ) {
    return "Add at least one valid tech stack."
  }
}

export async function saveProject(formData: FormData) {
  await requireAdmin()
  const id = field(formData, "id")
  const input = projectInput(formData)
  const project = { ...input, slug: await uniqueProjectSlug(input.title, id) }
  const error = validateProject(project)
  if (error)
    redirect(
      `/admin/projects/${id || "new"}?error=${encodeURIComponent(error)}`
    )

  if (id) {
    const [current] = await db
      .select({ slug: projects.slug })
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1)
    if (!current) redirect("/admin/projects?error=Project%20not%20found.")
    await db
      .update(projects)
      .set({ ...project, updatedAt: new Date() })
      .where(eq(projects.id, id))
    if (current.slug !== project.slug)
      revalidatePath(`/projects/${current.slug}`)
  } else {
    await db.insert(projects).values({ id: crypto.randomUUID(), ...project })
  }

  revalidatePath("/projects")
  revalidatePath(`/projects/${project.slug}`)
  revalidatePath("/admin/projects")
  redirect("/admin/projects")
}

export async function toggleProject(id: string) {
  await requireAdmin()
  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1)
  if (!project) return
  await db
    .update(projects)
    .set({ published: !project.published, updatedAt: new Date() })
    .where(eq(projects.id, id))
  revalidatePath("/projects")
  revalidatePath(`/projects/${project.slug}`)
  revalidatePath("/admin/projects")
}

export async function deleteProject(id: string) {
  await requireAdmin()
  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1)
  if (!project) return
  await db.delete(projects).where(eq(projects.id, id))
  revalidatePath("/projects")
  revalidatePath(`/projects/${project.slug}`)
  revalidatePath("/admin/projects")
}

export async function savePost(formData: FormData) {
  await requireAdmin()

  const id = field(formData, "id")
  const input = postInput(formData)
  const post = { ...input, slug: await uniquePostSlug(input.title, id) }
  const error = validatePost(post)
  if (error)
    redirect(`/admin/posts/${id || "new"}?error=${encodeURIComponent(error)}`)

  if (id) {
    const [current] = await db
      .select({ slug: posts.slug })
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)
    if (!current) redirect("/admin/posts?error=Post%20not%20found.")
    await db
      .update(posts)
      .set({ ...post, updatedAt: new Date() })
      .where(eq(posts.id, id))
    if (current.slug !== post.slug) revalidatePath(`/posts/${current.slug}`)
  } else {
    await db.insert(posts).values({ id: crypto.randomUUID(), ...post })
  }

  revalidatePath("/posts")
  revalidatePath(`/posts/${post.slug}`)
  revalidatePath("/admin/posts")
  redirect("/admin/posts")
}

export async function togglePost(id: string) {
  await requireAdmin()
  const [post] = await db.select().from(posts).where(eq(posts.id, id)).limit(1)
  if (!post) return

  await db
    .update(posts)
    .set({ published: !post.published, updatedAt: new Date() })
    .where(eq(posts.id, id))
  revalidatePath("/posts")
  revalidatePath(`/posts/${post.slug}`)
  revalidatePath("/admin/posts")
}

export async function deletePost(id: string) {
  await requireAdmin()
  const [post] = await db.select().from(posts).where(eq(posts.id, id)).limit(1)
  if (!post) return

  await db.delete(posts).where(eq(posts.id, id))
  revalidatePath("/posts")
  revalidatePath(`/posts/${post.slug}`)
  revalidatePath("/admin/posts")
}

export async function saveContacts(
  _state: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  await requireAdmin()

  const contacts = {
    instagram: field(formData, "instagram"),
    tiktok: field(formData, "tiktok"),
    email: field(formData, "email"),
    github: field(formData, "github"),
    linkedin: field(formData, "linkedin"),
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacts.email)) {
    return { message: "Enter a valid email.", error: true }
  }

  const links = [
    contacts.instagram,
    contacts.tiktok,
    contacts.github,
    contacts.linkedin,
  ]
  if (!links.every(validWebUrl)) {
    return { message: "Enter complete http(s) links.", error: true }
  }

  await db
    .insert(siteSettings)
    .values({ ...defaultSiteSettings, ...contacts })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: { ...contacts, updatedAt: new Date() },
    })

  revalidatePath("/contacts")
  revalidatePath("/admin/contact")
  return { message: "Contacts saved." }
}
