import type { Metadata } from "next"

import PageSpotlight from "@/components/page-spotlight"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IconSchoolFilled, IconSitemapFilled } from "@tabler/icons-react"
import Image from "next/image"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Muhammad Yafi' Taqiyuddin, his background, education, interests, and approach to building digital products.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="A Little About Me"
        description="A short introduction about my background, interests, and the way I build digital products."
      />

      <section className="flex flex-col gap-4">
        <p className="text-muted-foreground">
          Hello, I&apos;m Muhammad Yafi&apos; Taqiyuddin. I&apos;m a Software
          Engineer and UI/UX Designer, as well as an Informatics Engineering
          student at Universitas Negeri Semarang who enjoys building digital
          products that feel polished, useful, and worth coming back to.
        </p>

        <p className="text-muted-foreground">
          My main focus is creating web platforms and mobile apps that are
          functional, efficient, and comfortable to use. I enjoy blending design
          thinking with programming logic using modern tools such as Next.js,
          TypeScript, Tailwind CSS, and React Native.
        </p>

        <p className="text-muted-foreground">
          I believe meaningful work often starts with curiosity, thoughtful
          conversations, and a shared willingness to grow. Because of that, I am
          always open to exchanging ideas, collaborating on projects, or simply
          talking about technology, design, and digital products.
        </p>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <h4 className="flex items-center gap-2 font-bold">
              <IconSchoolFilled className="size-5" />
              My Educations
            </h4>
            <p className="text-muted-foreground">My educational journey.</p>
          </div>

          <div>
            <Card className="w-full flex-row items-start gap-4 p-4 sm:gap-5 sm:p-5">
              <div className="relative w-20 shrink-0 self-stretch sm:w-24">
                <Image
                  src="/unnes.webp"
                  fill
                  sizes="(min-width: 640px) 96px, 80px"
                  alt="Universitas Negeri Semarang"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div>
                  <h5 className="text-base font-semibold sm:text-lg">
                    Universitas Negeri Semarang
                  </h5>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground sm:text-sm">
                  <p className="text-sm text-muted-foreground">
                    Bachelor&apos;s Degree in Informatics Engineering (S.Kom)
                  </p>
                  <p>GPA: 3.95/4.00</p>
                  <p>
                    2024 – Present <span className="text-border">•</span>{" "}
                    Semarang, Central Java, Indonesia 🇮🇩
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <h4 className="flex items-center gap-2 font-bold">
              <IconSitemapFilled className="size-5" />
              My Experience
            </h4>
            <p className="text-muted-foreground">
              My collaborative and hands-on experience across teams and
              communities.
            </p>
          </div>

          <div>
            <Card className="w-full flex-row items-start gap-4 p-4 sm:gap-5 sm:p-5">
              <div className="relative w-20 shrink-0 self-stretch sm:w-24">
                <Image
                  src="/unnes.webp"
                  fill
                  sizes="(min-width: 640px) 96px, 80px"
                  alt="Universitas Negeri Semarang"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div>
                  <h5 className="text-base font-semibold sm:text-lg">
                    Universitas Negeri Semarang
                  </h5>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground sm:text-sm">
                  <p className="text-sm text-muted-foreground">
                    Bachelor&apos;s Degree in Informatics Engineering (S.Kom)
                  </p>
                  <p>GPA: 3.95/4.00</p>
                  <p>
                    2024 – Present <span className="text-border">•</span>{" "}
                    Semarang, Central Java, Indonesia 🇮🇩
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
