import {
  boolean,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core"

export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey(),
  skills: jsonb("skills").$type<string[]>().notNull(),
  instagram: text("instagram").notNull(),
  tiktok: text("tiktok").notNull(),
  email: text("email").notNull(),
  github: text("github").notNull(),
  linkedin: text("linkedin").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const posts = pgTable(
  "post",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull(),
    cover: text("cover").notNull(),
    content: text("content").notNull(),
    published: boolean("published").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("post_slug_idx").on(table.slug)]
)

export type ProjectStack = { name: string; icon: string }

export const projects = pgTable(
  "project",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    type: text("type").notNull(),
    cover: text("cover").notNull(),
    liveUrl: text("live_url").notNull(),
    sourceUrl: text("source_url").notNull(),
    stack: jsonb("stack").$type<ProjectStack[]>().notNull(),
    content: text("content").notNull(),
    published: boolean("published").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("project_slug_idx").on(table.slug)]
)
