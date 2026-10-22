import PageSpotlight from "@/components/page-spotlight"
import { Card } from "@/components/ui/card"
import { IconCalendar, IconEye } from "@tabler/icons-react"
import Image from "next/image"
import Link from "next/link"

export default function PostsPage() {
  return (
    <div className="mx-auto relative flex w-full flex-col p-4 pt-0 -mt-12 gap-4">
      <PageSpotlight
        title="Posts"
        description="Notes, tutorials, and thoughts about software development."
      />

      <section className="space-y-4">
        <p className="text-muted-foreground">Total : 1</p>

        <Link href="/posts/hello-world" className="block outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Card className="w-full flex-row gap-0 p-0 transition-colors hover:bg-muted/30">
            <div className="relative aspect-4/3 w-32 shrink-0 overflow-hidden sm:w-44 md:w-52">
              <Image
              src="https://avatar.vercel.sh/shadcn1"
                alt="Hello World post cover"
                fill
                sizes="(min-width: 768px) 208px, (min-width: 640px) 176px, 128px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
              <h2 className="text-base font-semibold sm:text-lg">Hello World</h2>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                Welcome to my first post. A short introduction to this blog and
                what you can expect from future articles.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-3 text-xs text-muted-foreground sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <IconCalendar className="size-4" aria-hidden="true" />
                  <time dateTime="2026-10-22">October 22, 2026</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <IconEye className="size-4" aria-hidden="true" />
                  120 views
                </span>
              </div>
            </div>
          </Card>
        </Link>
      </section>
    </div>
  )
}
