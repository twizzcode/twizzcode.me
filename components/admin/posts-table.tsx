"use client"

import Image from "next/image"
import Link from "next/link"
import { useTransition } from "react"
import { IconEye, IconEyeOff, IconPencil, IconTrash } from "@tabler/icons-react"

import { deletePost, togglePost } from "@/app/admin/actions"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Post = {
  id: string
  title: string
  excerpt: string
  cover: string
  createdAt: Date
  published: boolean
}

export function PostsTable({ posts }: { posts: Post[] }) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-170 text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Post</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="px-4 py-3 font-medium">Created</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {posts.map((post) => (
            <tr key={post.id} className="transition-colors hover:bg-muted/30">
              <td className="px-4 py-3">
                <div className="flex min-w-80 items-center gap-3">
                  <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border bg-muted">
                    <Image src={post.cover} alt="" fill unoptimized sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{post.title}</p>
                    <p className="mt-1 line-clamp-2 max-w-md text-xs leading-5 text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={post.published ? "default" : "secondary"}>
                  {post.published ? "Active" : "Hidden"}
                </Badge>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                {post.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
                    aria-label={`Edit ${post.title}`}
                    title="Edit post"
                  >
                    <IconPencil />
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={pending}
                    aria-label={post.published ? `Hide ${post.title}` : `Publish ${post.title}`}
                    title={post.published ? "Hide post" : "Publish post"}
                    onClick={() => startTransition(() => togglePost(post.id))}
                  >
                    {post.published ? <IconEye /> : <IconEyeOff />}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={pending}
                    aria-label={`Delete ${post.title}`}
                    title="Delete post"
                    onClick={() => {
                      if (window.confirm(`Delete “${post.title}”?`)) {
                        startTransition(() => deletePost(post.id))
                      }
                    }}
                  >
                    <IconTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                No posts yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
