import Link from "@/components/navigation-link"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Badge } from "../ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip"
import Image from "next/image"
import StackIcon, { type IconName } from "tech-stack-icons"

export function CardProject({
  title,
  description,
  imageUrl,
  projectUrl,
  kategory,
  techStacks,
}: {
  title: string
  description: string
  imageUrl: string
  projectUrl: string
  kategory: string
  techStacks: { name: string; icon: string }[]
}) {
  return (
    <Card className="relative mx-auto h-[23rem] w-full max-w-sm pt-0">
      <Link
        href={projectUrl}
        aria-label={`View ${title}`}
        className="absolute inset-0 z-40 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      />
      <div className="absolute inset-x-0 top-0 z-30 aspect-video bg-black/35" />
      <Image
        src={imageUrl}
        alt={`${title} project cover`}
        width={512}
        height={512}
        unoptimized={
          !/^https:\/\/cdn\.twizzcode\.me\/projects\/[^?#]+$/.test(imageUrl)
        }
        sizes="(min-width: 416px) 384px, calc(100vw - 32px)"
        className="relative z-20 aspect-video w-full shrink-0 object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <Badge variant="secondary" className="absolute top-4 right-4 z-30">
          {kategory}
        </Badge>
        <CardTitle className="line-clamp-1" title={title}>
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-2" title={description}>
          {description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="relative z-50 mt-auto shrink-0 gap-3 overflow-x-auto">
        <TooltipProvider>
          {techStacks.map((tech) => (
            <Tooltip key={`${tech.name}-${tech.icon}`}>
              <TooltipTrigger
                render={
                  <span
                    aria-label={tech.name}
                    className="size-6 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    role="img"
                    tabIndex={0}
                  />
                }
              >
                <span className="size-6 dark:hidden">
                  <StackIcon
                    name={tech.icon as IconName}
                    variant="light"
                    className="size-6"
                  />
                </span>
                <span className="hidden size-6 dark:block">
                  <StackIcon
                    name={tech.icon as IconName}
                    variant="dark"
                    className="size-6"
                  />
                </span>
              </TooltipTrigger>
              <TooltipContent>{tech.name}</TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </CardFooter>
    </Card>
  )
}
