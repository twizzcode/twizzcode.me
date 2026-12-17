import {
  boolean,
  date,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core"

import type { AchievementType } from "@/lib/achievements"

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

export const achievements = pgTable("achievement", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").$type<AchievementType>().notNull(),
  issuer: text("issuer").notNull(),
  date: date("date", { mode: "string" }).notNull(),
  reference: text("reference"),
  image: text("image"),
  tags: jsonb("tags").$type<string[]>().notNull(),
  description: text("description").notNull(),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const educations = pgTable("education", {
  id: text("id").primaryKey(),
  institution: text("institution").notNull(),
  role: text("role").notNull(),
  period: text("period").notNull(),
  location: text("location").notNull(),
  extra: text("extra"),
  image: text("image"),
  sortOrder: integer("sort_order").default(0).notNull(),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const experiences = pgTable("experience", {
  id: text("id").primaryKey(),
  institution: text("institution").notNull(),
  role: text("role").notNull(),
  period: text("period").notNull(),
  location: text("location").notNull(),
  image: text("image"),
  details: text("details").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const analyticsWebsites = pgTable(
  "analytics_website",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    measurementId: text("measurement_id").notNull(),
    propertyId: text("property_id"),
    tracked: boolean("tracked").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("analytics_website_measurement_id_idx").on(table.measurementId),
    uniqueIndex("analytics_website_property_id_idx").on(table.propertyId),
  ]
)
