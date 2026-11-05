import type { Metadata } from "next"

import PageSpotlight from "@/components/page-spotlight"
import { CardProject } from "@/components/shared/card-project"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  IconChevronRight,
  IconCodeCircleFilled,
  IconFolderOpenFilled,
} from "@tabler/icons-react"
import StackIcon from "tech-stack-icons"
import { getSiteSettings } from "@/lib/site-settings"
import { skills } from "@/lib/skills"
import { createPageMetadata, siteDescription, siteTitle } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
})

export default async function Page() {
  const settings = await getSiteSettings()
  const visibleSkills = skills.filter((skill) =>
    settings.skills.includes(skill.icon)
  )

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Welcome to Twizzcode Space."
        description="Hi, I'm Muhammad Yafi' Taqiyuddin. You can call me Yafi."
      />

      <section>
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold">Based in Semarang, Indonesia 🇮🇩</h4>
          <p className="text-muted-foreground">
            A Software Engineer and coding content creator dedicated to building
            impactful digital solutions. I specialize in developing scalable web
            platforms and mobile applications using a modern tech stack,
            primarily Next.js, TypeScript, React Native, and Expo.
          </p>
          <p className="text-muted-foreground">
            My focus is on crafting software architecture that is
            well-structured, maintainable, and aligned with business goals. I
            combine technical expertise with proactive communication and
            leadership to ensure every project delivers logical clarity and a
            meaningful real-world impact.
          </p>
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <h4 className="flex items-center gap-2 font-bold">
            <IconCodeCircleFilled className="size-5" />
            Skills
          </h4>
          <p className="text-muted-foreground">My professional skills.</p>

          <div className="flex flex-wrap gap-2.5">
            {visibleSkills.map((skill) => (
              <div
                key={skill.name}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5 md:text-sm ${skill.tone}`}
              >
                <span className="size-4 dark:hidden">
                  <StackIcon
                    name={skill.icon}
                    variant="light"
                    className="size-4 rounded-sm"
                  />
                </span>
                <span className="hidden size-4 dark:inline-block">
                  <StackIcon
                    name={skill.icon}
                    variant="dark"
                    className="size-4 rounded-sm"
                  />
                </span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 font-bold">
              <IconFolderOpenFilled className="size-5" />
              Selected Projects
            </h4>
            <Button size="sm" variant="outline">
              See More Projects
              <span>
                <IconChevronRight />
              </span>
            </Button>
          </div>
          <p className="text-muted-foreground">
            A quick look at projects that best reflect how I build digital
            products: structured, relevant, and grounded in practical impact.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CardProject
              title="Twizzcode"
              description="A personal website and blog built with Next.js, TypeScript, Tailwind CSS, and Vercel."
              imageUrl="https://avatar.vercel.sh/shadcn1"
              projectUrl="/projects/twizzcode"
              kategory="Web Development"
              techStacks={[
                { name: "Next.js", icon: "nextjs" },
                { name: "TypeScript", icon: "typescript" },
                { name: "Tailwind CSS", icon: "tailwindcss" },
                { name: "Vercel", icon: "vercel" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
