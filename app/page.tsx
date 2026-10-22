import PageSpotlight from "@/components/page-spotlight"
import { CardProject } from "@/components/shared/card-project"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IconChevronCompactRight, IconChevronRight, IconCode, IconCodeCircleFilled, IconFolder, IconFolderOpenFilled } from "@tabler/icons-react"
import StackIcon, { type IconName } from "tech-stack-icons"

const skills = [
  {
    name: "Next.js",
    icon: "nextjs",
    tone: "border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    tone: "border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  {
    name: "React",
    icon: "react",
    tone: "border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    name: "React Native",
    icon: "reactnative",
    tone: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    name: "Expo",
    icon: "expo",
    tone: "border-slate-500/20 bg-slate-500/10 text-slate-700 dark:text-slate-300",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    tone: "border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    tone: "border-green-500/20 bg-green-500/10 text-green-700 dark:text-green-300",
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    tone: "border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    tone: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    name: "Prisma",
    icon: "prisma",
    tone: "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  },
  {
    name: "Docker",
    icon: "docker",
    tone: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    name: "Git",
    icon: "git",
    tone: "border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-300",
  },
  {
    name: "GitHub",
    icon: "github",
    tone: "border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
  },
  {
    name: "Figma",
    icon: "figma",
    tone: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
  },
  {
    name: "Vercel",
    icon: "vercel",
    tone: "border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
  },
] satisfies { name: string; icon: IconName; tone: string }[]

export default function Page() {
  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 p-4 pt-0">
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
            {skills.map((skill) => (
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
          <div className="flex justify-between items-center">
            <h4 className="flex items-center gap-2 font-bold">
              <IconFolderOpenFilled className="size-5" />
              Selected Projects
            </h4>
            <Button size="sm" variant="outline">
              See More Projects
              <span><IconChevronRight /></span>
            </Button>
          </div>
          <p className="text-muted-foreground">A quick look at projects that best reflect how I build digital products: structured, relevant, and grounded in practical impact.</p>

          <div className="grid grid-cols-2 gap-4">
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
