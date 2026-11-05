import type { Metadata } from "next"
import { asc, eq } from "drizzle-orm"

import { AboutExperienceCard } from "@/components/about-experience-card"
import PageSpotlight from "@/components/page-spotlight"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IconSchoolFilled, IconSitemapFilled } from "@tabler/icons-react"
import Image from "next/image"
import { aboutIntro, aboutParagraphs } from "@/lib/about"
import { db } from "@/lib/db"
import { educations, experiences } from "@/lib/db/site-schema"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Muhammad Yafi' Taqiyuddin, his background, education, interests, and approach to building digital products.",
  path: "/about",
})

export default async function AboutPage() {
  const [education, experience] = await Promise.all([
    db
      .select()
      .from(educations)
      .where(eq(educations.published, true))
      .orderBy(asc(educations.sortOrder), asc(educations.createdAt)),
    db
      .select()
      .from(experiences)
      .where(eq(experiences.published, true))
      .orderBy(asc(experiences.sortOrder), asc(experiences.createdAt)),
  ])

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="A Little About Me"
        description="A short introduction about my background, interests, and the way I build digital products."
      />

      <section className="flex flex-col gap-4">
        {aboutParagraphs(aboutIntro).map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground">
            {paragraph}
          </p>
        ))}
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

          <div className="space-y-4">
            {education.map((entry) => (
              <Card
                key={entry.id}
                className="w-full flex-row items-center gap-4 p-4 sm:gap-5 sm:p-5"
              >
                <div className="relative flex size-16 shrink-0 items-center justify-center sm:size-18">
                  {entry.image && (
                    <Image
                      src={entry.image}
                      fill
                      sizes="72px"
                      alt={`${entry.institution} logo`}
                      className="object-contain"
                      unoptimized
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h5 className="text-base font-semibold sm:text-lg">
                    {entry.institution}
                  </h5>
                  <p className="text-muted-foreground">{entry.role}</p>
                  {entry.extra && (
                    <p className="text-muted-foreground">{entry.extra}</p>
                  )}
                  <p>
                    {entry.period} <span className="text-border">•</span>{" "}
                    {entry.location}
                  </p>
                </div>
              </Card>
            ))}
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

          <div className="space-y-4">
            {experience.map((entry) => (
              <AboutExperienceCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
