import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { PostForm } from "@/components/admin/post-form"
import PageSpotlight from "@/components/page-spotlight"
import { db } from "@/lib/db"
import { posts } from "@/lib/db/site-schema"

type EditPostPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}

export default async function EditPostPage({ params, searchParams }: EditPostPageProps) {
  const { id } = await params
  const { error } = await searchParams
  const post = id === "new"
    ? undefined
    : (await db.select().from(posts).where(eq(posts.id, id)).limit(1))[0]

  if (id !== "new" && !post) notFound()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title={post ? "Edit post" : "Add post"}
        description={post ? "Update article content and visibility." : "Create a new article."}
        showSpotlight={false}
      />
      <PostForm post={post} error={error} />
    </div>
  )
}
