import type { Metadata } from "next"
import { desc, eq } from "drizzle-orm"
import { IconCalendar } from "@tabler/icons-react"
import Image from "next/image"

import Link from "@/components/navigation-link"
import PageSpotlight from "@/components/page-spotlight"
import { Card } from "@/components/ui/card"
import { db } from "@/lib/db"
import { posts } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Posts",
  description:
    "Read notes, tutorials, and thoughts about software development from Muhammad Yafi' Taqiyuddin.",
  path: "/posts",
})

export default async function PostsPage() {
  const publishedPosts = await db
    .select({
      id: posts.id,
      slug: posts.slug,
      title: posts.title,
      excerpt: posts.excerpt,
      cover: posts.cover,
      createdAt: posts.createdAt,
    })
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(desc(posts.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Posts"
        description="Notes, tutorials, and thoughts about software development."
      />

      <section className="space-y-4">
        <p className="text-muted-foreground">Total: {publishedPosts.length}</p>
        {publishedPosts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.slug}`}
            className="block outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="w-full flex-row gap-0 p-0 transition-colors hover:bg-muted/30">
              <div className="relative aspect-video w-32 shrink-0 overflow-hidden sm:w-44 md:w-52">
                <Image
                  src={post.cover}
                  alt={`${post.title} post cover`}
                  fill
                  unoptimized={
                    !/^https:\/\/cdn\.twizzcode\.me\/posts\/[^?#]+$/.test(
                      post.cover
                    )
                  }
                  sizes="(min-width: 768px) 208px, (min-width: 640px) 176px, 128px"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                <h2 className="text-base font-semibold sm:text-lg">
                  {post.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-muted-foreground">
                  <IconCalendar className="size-4" aria-hidden="true" />
                  <time dateTime={post.createdAt.toISOString()}>
                    {post.createdAt.toLocaleDateString("en-US", {
                      dateStyle: "long",
                    })}
                  </time>
                </div>
              </div>
            </Card>
          </Link>
        ))}
        {publishedPosts.length === 0 && (
          <p className="rounded-xl border p-8 text-center text-muted-foreground">
            No posts published yet.
          </p>
        )}
      </section>
    </div>
  )
}
