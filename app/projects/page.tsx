import PageSpotlight from "@/components/page-spotlight"
import { CardProject } from "@/components/shared/card-project"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { IconChevronDown, IconSearch } from "@tabler/icons-react"

export default function ProjectsPage() {
  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 p-4 pt-0">
      <PageSpotlight
        title="Projects"
        description="Selected experiments, products, and applications I have built."
      />

      <section>
        <div className="flex flex-col gap-3 sm:flex-row">
          <InputGroup className="h-10 flex-1">
            <InputGroupInput
              aria-label="Search projects"
              placeholder="Search projects..."
            />
            <InputGroupAddon>
              <IconSearch aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="h-10 sm:w-36" />}
            >
              Type
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project type</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">All types</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="web">Web</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mobile">Mobile</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="ui-ux">UI/UX</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className="h-10 sm:w-44" />}
            >
              Category
              <IconChevronDown className="ml-auto" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup defaultValue="all">
                <DropdownMenuLabel>Project category</DropdownMenuLabel>
                <DropdownMenuRadioItem value="all">All categories</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="personal">Personal Project</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="freelance">Freelance</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="internship">Internship</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="competition">Competition</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section className="mt-5">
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
      </section>
    </div>
  )
}
