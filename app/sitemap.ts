import type { MetadataRoute } from "next"
import { desc, eq } from "drizzle-orm"

import { db } from "@/lib/db"
import { posts, projects } from "@/lib/db/site-schema"
import { siteUrl } from "@/lib/seo"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [publishedPosts, publishedProjects] = await Promise.all([
    db
      .select({ slug: posts.slug, updatedAt: posts.updatedAt })
      .from(posts)
      .where(eq(posts.published, true))
      .orderBy(desc(posts.updatedAt)),
    db
      .select({ slug: projects.slug, updatedAt: projects.updatedAt })
      .from(projects)
      .where(eq(projects.published, true))
      .orderBy(desc(projects.updatedAt)),
  ])
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: new URL("/", siteUrl).href,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/about", siteUrl).href,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: new URL("/projects", siteUrl).href,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: new URL("/posts", siteUrl).href,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: new URL("/achievements", siteUrl).href,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/statistics", siteUrl).href,
      changeFrequency: "daily",
      priority: 0.6,
    },
    {
      url: new URL("/contacts", siteUrl).href,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ]

  return [
    ...staticPages,
    ...publishedPosts.map((post) => ({
      url: new URL(`/posts/${post.slug}`, siteUrl).href,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...publishedProjects.map((project) => ({
      url: new URL(`/projects/${project.slug}`, siteUrl).href,
      lastModified: project.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
