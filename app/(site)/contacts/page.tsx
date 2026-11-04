import type { Metadata } from "next"

import PageSpotlight from "@/components/page-spotlight"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTiktok,
  IconMail,
} from "@tabler/icons-react"
import type { ReactNode } from "react"
import { getSiteSettings } from "@/lib/site-settings"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Muhammad Yafi' Taqiyuddin for software projects, collaboration, or questions.",
  path: "/contacts",
})

type ContactCard = {
  title: string
  description: string
  cta: string
  href: string
  icon: ReactNode
  className: string
  span?: string
  decoration: ReactNode
}

export default async function ContactsPage() {
  const settings = await getSiteSettings()
  const contactCards: ContactCard[] = [
    {
      title: "Email",
      description:
        "Send me an email for projects, questions, or collaborations.",
      cta: "Send email",
      href: `mailto:${settings.email}`,
      icon: <IconMail stroke={1.8} className="size-9" />,
      className: "from-red-700 via-red-700 to-red-900 text-red-50",
      span: "md:col-span-2",
      decoration: (
        <>
          <div className="absolute -bottom-10 -left-12 h-32 w-32 rounded-full bg-white/8 blur-2xl" />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-white/[0.04] [clip-path:polygon(0_0,100%_50%,0_100%)]" />
        </>
      ),
    },
    {
      title: "Instagram",
      description: "Follow my latest updates and creative work on Instagram.",
      cta: "Visit Instagram",
      href: settings.instagram,
      icon: <IconBrandInstagram stroke={1.8} className="size-9" />,
      className: "from-fuchsia-700 via-pink-600 to-orange-500 text-pink-50",
      decoration: (
        <>
          <div className="absolute top-2 -left-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-white/[0.04] [clip-path:polygon(0_0,100%_50%,0_100%)]" />
        </>
      ),
    },
    {
      title: "LinkedIn",
      description: "Connect with me and explore my professional experience.",
      cta: "Visit LinkedIn",
      href: settings.linkedin,
      icon: <IconBrandLinkedin stroke={1.8} className="size-9" />,
      className: "from-sky-800 via-sky-700 to-cyan-900 text-sky-50",
      decoration: (
        <>
          <div className="absolute inset-y-0 left-0 w-2/3 bg-white/[0.04] [clip-path:polygon(0_0,100%_50%,0_100%)]" />
          <div className="absolute top-8 right-10 h-28 w-28 rounded-3xl bg-white/[0.05] blur-3xl" />
        </>
      ),
    },
    {
      title: "TikTok",
      description: "Watch short coding content and development tips on TikTok.",
      cta: "Visit TikTok",
      href: settings.tiktok,
      icon: <IconBrandTiktok stroke={1.8} className="size-9" />,
      className: "from-zinc-700 via-zinc-800 to-zinc-950 text-zinc-100",
      decoration: (
        <>
          <div className="absolute bottom-0 -left-8 h-40 w-24 rotate-12 bg-white/[0.05]" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-white/[0.04] [clip-path:polygon(0_0,75%_0,55%_50%,75%_100%,0_100%)]" />
        </>
      ),
    },
    {
      title: "GitHub",
      description: "Browse my open-source projects and code repositories.",
      cta: "Visit GitHub",
      href: settings.github,
      icon: <IconBrandGithub stroke={1.8} className="size-9" />,
      className: "from-slate-800 via-slate-900 to-blue-950 text-slate-100",
      decoration: (
        <>
          <div className="absolute inset-y-0 left-0 w-1/2 bg-white/[0.04] [clip-path:polygon(0_0,80%_0,100%_50%,80%_100%,0_100%)]" />
          <div className="absolute top-0 -left-6 h-44 w-44 rounded-full bg-white/[0.04]" />
        </>
      ),
    },
  ]

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Contacts"
        description="Get in touch for collaborations, projects, or a quick conversation."
      />

      <section className="w-full space-y-5">
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {contactCards.map((card) => (
              <article
                key={card.title}
                className={`group relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br p-5 shadow-sm ${card.className} ${card.span ?? ""}`}
              >
                {card.decoration}

                <div className="relative flex min-h-32 flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h2 className="text-xl font-semibold tracking-tight">
                        {card.title}
                      </h2>
                      <p className="max-w-sm text-sm text-white/75">
                        {card.description}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-white/45 p-2.5 text-white/90">
                      {card.icon}
                    </div>
                  </div>

                  <a
                    href={card.href}
                    target={
                      card.href.startsWith("https://") ? "_blank" : undefined
                    }
                    rel={
                      card.href.startsWith("https://")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "w-fit bg-white/85 font-medium text-zinc-950 hover:bg-white"
                    )}
                  >
                    {card.cta}
                    <IconArrowUpRight stroke={2} className="size-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
