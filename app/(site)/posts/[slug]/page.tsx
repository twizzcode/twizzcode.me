import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { and, eq } from "drizzle-orm"
import { cache } from "react"
import { IconArrowLeft, IconCalendar } from "@tabler/icons-react"

import Link from "@/components/navigation-link"
import { ShareButton } from "@/components/share-button"
import { RichTextContent } from "@/components/editor/rich-text-content"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { db } from "@/lib/db"
import { posts } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

type PostPageProps = { params: Promise<{ slug: string }> }

const getPost = cache(async (slug: string) => {
  return (
    await db
      .select()
      .from(posts)
      .where(and(eq(posts.slug, slug), eq(posts.published, true)))
      .limit(1)
  )[0]
})

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  return post
    ? createPageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/posts/${post.slug}`,
        image: post.cover,
        type: "article",
      })
    : { title: "Post not found", robots: { index: false, follow: false } }
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-10 sm:py-14">
      <article>
        <header className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {post.excerpt}
            </p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
            <Image
              src={post.cover}
              alt={`${post.title} post cover`}
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 736px, calc(100vw - 32px)"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <IconCalendar className="size-4" aria-hidden="true" />
              <time dateTime={post.createdAt.toISOString()}>
                {post.createdAt.toLocaleDateString("en-US", {
                  dateStyle: "long",
                })}
              </time>
            </span>
            <ShareButton title={post.title} type="post" />
          </div>
        </header>

        <Separator className="my-8" />
        <div className="text-muted-foreground">
          <RichTextContent content={post.content} />
        </div>
      </article>

      <Separator />
      <nav aria-label="Post navigation">
        <Link href="/posts" className={buttonVariants({ variant: "outline" })}>
          <IconArrowLeft className="size-4" aria-hidden="true" />
          All posts
        </Link>
      </nav>
    </div>
  )
}
