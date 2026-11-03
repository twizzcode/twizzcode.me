import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconHeart,
  IconMail,
} from "@tabler/icons-react"
import Link from "@/components/navigation-link"

const socialLinkClassName =
  "inline-flex items-center rounded-full border border-transparent p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-sidebar-border hover:bg-sidebar-accent/60 hover:text-foreground"

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-sidebar-border/80">
      <div className="flex flex-col items-center justify-center gap-8 px-6 py-12 text-center md:gap-10">
        <h2 className="max-w-2xl text-xl font-semibold tracking-tight text-balance md:text-2xl">
          Feel free to reach out—our doors are open for creative minds and
          collaborations!
        </h2>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-4">
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-sidebar-border">
                |
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Link
                href="/about"
                className="transition-colors hover:text-foreground"
              >
                About
              </Link>
              <span aria-hidden="true" className="text-sidebar-border">
                |
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Link
                href="/projects"
                className="transition-colors hover:text-foreground"
              >
                Projects
              </Link>
              <span aria-hidden="true" className="text-sidebar-border">
                |
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Link
                href="/post"
                className="transition-colors hover:text-foreground"
              >
                Posts
              </Link>
              <span aria-hidden="true" className="text-sidebar-border">
                |
              </span>
            </li>
            <li>
              <Link
                href="/contacts"
                className="transition-colors hover:text-foreground"
              >
                Contacts
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <li>
            <a
              href="https://github.com/twizzcode"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={socialLinkClassName}
            >
              <IconBrandGithub
                aria-hidden="true"
                className="size-5"
                stroke={1.8}
              />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/twizzcode/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className={socialLinkClassName}
            >
              <IconBrandInstagram
                aria-hidden="true"
                className="size-5"
                stroke={1.8}
              />
            </a>
          </li>
          <li>
            <Link
              href="/contacts"
              aria-label="WhatsApp"
              title="WhatsApp"
              className={socialLinkClassName}
            >
              <IconBrandWhatsapp
                aria-hidden="true"
                className="size-5"
                stroke={1.8}
              />
            </Link>
          </li>
          <li>
            <a
              href="mailto:twizzcode@gmail.com"
              aria-label="twizzcode@gmail.com"
              title="twizzcode@gmail.com"
              className={socialLinkClassName}
            >
              <IconMail aria-hidden="true" className="size-5" stroke={1.8} />
            </a>
          </li>
        </ul>

        <div className="flex max-w-3xl flex-col items-center justify-center gap-2 border-t border-sidebar-border pt-4 text-sm text-sidebar-foreground/65 md:flex-row">
          <p className="inline-flex items-center gap-2 text-center">
            <span>Built with</span>
            <IconHeart
              aria-hidden="true"
              className="size-4 text-rose-500"
              stroke={1.8}
            />
            <span>Twizz Code Copyright 2026</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
