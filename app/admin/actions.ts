"use server"

import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { eq, like, ne } from "drizzle-orm"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  achievements,
  analyticsWebsites,
  educations,
  experiences,
  posts,
  projects,
  siteSettings,
  type ProjectStack,
} from "@/lib/db/site-schema"
import {
  achievementTypes,
  isAchievementDate,
  parseAchievementTags,
} from "@/lib/achievements"
import { defaultSiteSettings } from "@/lib/site-settings"
import { skills } from "@/lib/skills"
import { slugifyPostTitle } from "@/lib/posts"
import { validPostContent } from "@/lib/post-content"
import {
  extractMeasurementId,
  findGoogleAnalyticsProperty,
} from "@/lib/google-analytics"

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

function achievementInput(formData: FormData) {
  return {
    title: field(formData, "title"),
    type: field(formData, "type"),
    issuer: field(formData, "issuer"),
    date: field(formData, "date"),
    reference: field(formData, "reference") || null,
    image: field(formData, "image") || null,
    tags: parseAchievementTags(field(formData, "tags")),
    description: field(formData, "description"),
    published: formData.get("published") === "on",
  }
}

function validateAchievement(achievement: ReturnType<typeof achievementInput>) {
  if (
    !achievement.title ||
    !achievement.issuer ||
    !achievement.date ||
    !achievement.description
  ) {
    return "Complete all required fields."
  }
  if (!isAchievementDate(achievement.date)) {
    return "Select a valid date."
  }
  if (
    achievement.title.length > 200 ||
    achievement.issuer.length > 200 ||
    (achievement.reference?.length ?? 0) > 200 ||
    achievement.description.length > 2_000
  ) {
    return "Achievement information is too long."
  }
  if (!achievementTypes.some((type) => type === achievement.type)) {
    return "Select a valid achievement type."
  }
  if (
    achievement.tags.length > 20 ||
    achievement.tags.some((tag) => tag.length > 100)
  ) {
    return "Use at most 20 tags, each under 100 characters."
  }
  if (achievement.image) {
    const webpDataUrl = /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(
      achievement.image
    )
    const localWebp = /^\/[^?#]+\.webp(?:[?#].*)?$/i.test(achievement.image)
    if (!webpDataUrl && !localWebp && !validWebUrl(achievement.image)) {
      return "Upload a valid achievement image."
    }
    if (achievement.image.length > 2_100_000) {
      return "Achievement image is too large."
    }
  }
}

export async function saveAchievement(formData: FormData) {
  await requireAdmin()
  const id = field(formData, "id")
  const input = achievementInput(formData)
  const error = validateAchievement(input)
  if (error) {
    redirect(
      `/admin/achievements/${id || "new"}?error=${encodeURIComponent(error)}`
    )
  }

  const achievement = {
    ...input,
    type: input.type as (typeof achievementTypes)[number],
  }
  if (id) {
    const [current] = await db
      .select({ id: achievements.id })
      .from(achievements)
      .where(eq(achievements.id, id))
      .limit(1)
    if (!current) {
      redirect("/admin/achievements?error=Achievement%20not%20found.")
    }
    await db
      .update(achievements)
      .set({ ...achievement, updatedAt: new Date() })
      .where(eq(achievements.id, id))
  } else {
    await db
      .insert(achievements)
      .values({ id: crypto.randomUUID(), ...achievement })
  }

  revalidatePath("/achievements")
  revalidatePath("/admin/achievements")
  redirect("/admin/achievements")
}

export async function toggleAchievement(id: string) {
  await requireAdmin()
  const [achievement] = await db
    .select({ published: achievements.published })
    .from(achievements)
    .where(eq(achievements.id, id))
    .limit(1)
  if (!achievement) return

  await db
    .update(achievements)
    .set({ published: !achievement.published, updatedAt: new Date() })
    .where(eq(achievements.id, id))
  revalidatePath("/achievements")
  revalidatePath("/admin/achievements")
}

export async function deleteAchievement(id: string) {
  await requireAdmin()
  await db.delete(achievements).where(eq(achievements.id, id))
  revalidatePath("/achievements")
  revalidatePath("/admin/achievements")
}

function aboutInput(formData: FormData) {
  const sortOrder = Number(field(formData, "sortOrder"))
  return {
    institution: field(formData, "institution"),
    role: field(formData, "role"),
    period: field(formData, "period"),
    location: field(formData, "location"),
    image: field(formData, "image") || null,
    sortOrder,
    published: formData.get("published") === "on",
  }
}

function validateAboutInput(entry: ReturnType<typeof aboutInput>) {
  if (!entry.institution || !entry.role || !entry.period || !entry.location) {
    return "Complete all required fields."
  }
  if (
    entry.institution.length > 200 ||
    entry.role.length > 300 ||
    entry.period.length > 100 ||
    entry.location.length > 200
  ) {
    return "About entry information is too long."
  }
  if (
    !Number.isSafeInteger(entry.sortOrder) ||
    Math.abs(entry.sortOrder) > 10_000
  ) {
    return "Sort order must be an integer between -10,000 and 10,000."
  }
  if (entry.image) {
    const localWebp = /^\/[^?#]+\.webp(?:[?#].*)?$/i.test(entry.image)
    if (!localWebp && !validWebUrl(entry.image)) return "Upload a valid logo."
  }
}

export async function saveEducation(formData: FormData) {
  await requireAdmin()
  const id = field(formData, "id")
  const entry = {
    ...aboutInput(formData),
    extra: field(formData, "extra") || null,
  }
  const error =
    validateAboutInput(entry) ||
    ((entry.extra?.length ?? 0) > 200
      ? "Education information is too long."
      : undefined)
  if (error) {
    redirect(
      `/admin/about/education/${id || "new"}?error=${encodeURIComponent(error)}`
    )
  }

  if (id) {
    const [current] = await db
      .select({ id: educations.id })
      .from(educations)
      .where(eq(educations.id, id))
      .limit(1)
    if (!current) redirect("/admin/about?error=Education%20not%20found.")
    await db
      .update(educations)
      .set({ ...entry, updatedAt: new Date() })
      .where(eq(educations.id, id))
  } else {
    await db.insert(educations).values({ id: crypto.randomUUID(), ...entry })
  }

  revalidatePath("/about")
  revalidatePath("/admin/about")
  redirect("/admin/about")
}

export async function toggleEducation(id: string) {
  await requireAdmin()
  const [entry] = await db
    .select({ published: educations.published })
    .from(educations)
    .where(eq(educations.id, id))
    .limit(1)
  if (!entry) return
  await db
    .update(educations)
    .set({ published: !entry.published, updatedAt: new Date() })
    .where(eq(educations.id, id))
  revalidatePath("/about")
  revalidatePath("/admin/about")
}

export async function deleteEducation(id: string) {
  await requireAdmin()
  await db.delete(educations).where(eq(educations.id, id))
  revalidatePath("/about")
  revalidatePath("/admin/about")
}

export async function saveExperience(formData: FormData) {
  await requireAdmin()
  const id = field(formData, "id")
  const entry = {
    ...aboutInput(formData),
    details: field(formData, "details"),
  }
  const error =
    validateAboutInput(entry) ||
    (!entry.details
      ? "Add experience details."
      : entry.details.length > 3_000
        ? "Experience details are too long."
        : undefined)
  if (error) {
    redirect(
      `/admin/about/experience/${id || "new"}?error=${encodeURIComponent(error)}`
    )
  }

  if (id) {
    const [current] = await db
      .select({ id: experiences.id })
      .from(experiences)
      .where(eq(experiences.id, id))
      .limit(1)
    if (!current) redirect("/admin/about?error=Experience%20not%20found.")
    await db
      .update(experiences)
      .set({ ...entry, updatedAt: new Date() })
      .where(eq(experiences.id, id))
  } else {
    await db.insert(experiences).values({ id: crypto.randomUUID(), ...entry })
  }

  revalidatePath("/about")
  revalidatePath("/admin/about")
  redirect("/admin/about")
}

export async function toggleExperience(id: string) {
  await requireAdmin()
  const [entry] = await db
    .select({ published: experiences.published })
    .from(experiences)
    .where(eq(experiences.id, id))
    .limit(1)
  if (!entry) return
  await db
    .update(experiences)
    .set({ published: !entry.published, updatedAt: new Date() })
    .where(eq(experiences.id, id))
  revalidatePath("/about")
  revalidatePath("/admin/about")
}

export async function deleteExperience(id: string) {
  await requireAdmin()
  await db.delete(experiences).where(eq(experiences.id, id))
  revalidatePath("/about")
  revalidatePath("/admin/about")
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

export async function saveAnalyticsWebsite(
  _state: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  await requireAdmin()
  const measurementId = extractMeasurementId(field(formData, "tag"))
  if (!measurementId) {
    return {
      message: "Paste a valid Google tag containing a G- measurement ID.",
      error: true,
    }
  }

  const resolved = await findGoogleAnalyticsProperty(measurementId)
  const [existing] = await db
    .select()
    .from(analyticsWebsites)
    .where(eq(analyticsWebsites.measurementId, measurementId))
    .limit(1)

  if (resolved) {
    const [propertyOwner] = await db
      .select({ id: analyticsWebsites.id })
      .from(analyticsWebsites)
      .where(eq(analyticsWebsites.propertyId, resolved.propertyId))
      .limit(1)
    if (propertyOwner && propertyOwner.id !== existing?.id) {
      return {
        message: "This GA4 property is already connected to another tag.",
        error: true,
      }
    }
  }

  if (existing) {
    await db
      .update(analyticsWebsites)
      .set({
        name: resolved?.name ?? existing.name,
        propertyId: resolved?.propertyId ?? existing.propertyId,
        updatedAt: new Date(),
      })
      .where(eq(analyticsWebsites.id, existing.id))
  } else {
    const [first] = await db
      .select({ id: analyticsWebsites.id })
      .from(analyticsWebsites)
      .limit(1)
    await db.insert(analyticsWebsites).values({
      id: crypto.randomUUID(),
      name: resolved?.name ?? measurementId,
      measurementId,
      propertyId: resolved?.propertyId ?? null,
      tracked: !first,
    })
  }

  revalidatePath("/admin/analytics")
  revalidatePath("/statistics")
  revalidatePath("/", "layout")
  return resolved
    ? { message: `${resolved.name} connected.` }
    : {
        message:
          "Tag saved, but Property ID could not be resolved. Check service account access, then submit this tag again.",
        error: true,
      }
}

export async function trackAnalyticsWebsite(id: string) {
  await requireAdmin()
  const [website] = await db
    .select({ id: analyticsWebsites.id })
    .from(analyticsWebsites)
    .where(eq(analyticsWebsites.id, id))
    .limit(1)
  if (!website) return

  await db.batch([
    db
      .update(analyticsWebsites)
      .set({ tracked: false, updatedAt: new Date() })
      .where(ne(analyticsWebsites.id, id)),
    db
      .update(analyticsWebsites)
      .set({ tracked: true, updatedAt: new Date() })
      .where(eq(analyticsWebsites.id, id)),
  ])
  revalidatePath("/admin/analytics")
  revalidatePath("/", "layout")
}

export async function deleteAnalyticsWebsite(id: string) {
  await requireAdmin()
  const [website] = await db
    .select({ tracked: analyticsWebsites.tracked })
    .from(analyticsWebsites)
    .where(eq(analyticsWebsites.id, id))
    .limit(1)
  await db.delete(analyticsWebsites).where(eq(analyticsWebsites.id, id))
  if (website?.tracked) {
    const [replacement] = await db
      .select({ id: analyticsWebsites.id })
      .from(analyticsWebsites)
      .limit(1)
    if (replacement) {
      await db
        .update(analyticsWebsites)
        .set({ tracked: true, updatedAt: new Date() })
        .where(eq(analyticsWebsites.id, replacement.id))
    }
  }
  revalidatePath("/admin/analytics")
  revalidatePath("/statistics")
  revalidatePath("/", "layout")
}
