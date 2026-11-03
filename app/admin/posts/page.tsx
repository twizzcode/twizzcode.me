import Link from "next/link"
import { desc } from "drizzle-orm"
import { IconPlus } from "@tabler/icons-react"

import { PostsTable } from "@/components/admin/posts-table"
import PageSpotlight from "@/components/page-spotlight"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { db } from "@/lib/db"
import { posts } from "@/lib/db/site-schema"

export default async function PostsAdminPage() {
  const allPosts = await db.select().from(posts).orderBy(desc(posts.createdAt))

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Posts"
        description="Manage articles published on your portfolio."
        showSpotlight={false}
      />

      <section>
        <Card>
          <CardHeader>
            <CardTitle>All posts</CardTitle>
            <CardDescription>
              Edit, delete, or change post visibility.
            </CardDescription>
            <CardAction>
              <Link href="/admin/posts/new" className={buttonVariants()}>
                <IconPlus />
                Add post
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0">
            <PostsTable posts={allPosts} />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
