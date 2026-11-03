import { IconHome } from "@tabler/icons-react"

import { AppSidebar } from "@/components/app-sidebar"
import Link from "@/components/navigation-link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeaderContent } from "@/components/site-header-content"
import { ThemeToggle } from "@/components/theme-provider"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <SidebarProvider className="mx-auto max-w-5xl">
      <AppSidebar className="z-20 data-[side=left]:left-[max(0px,calc((100vw-64rem)/2))]" />
      <SidebarInset>
        <header className="sticky top-4 z-20 mx-4 flex h-14 items-center justify-between rounded-xl border bg-sidebar px-4 sm:mx-0">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href="/"
              className={buttonVariants({
                variant: "ghost",
                size: "icon-sm",
              })}
            >
              <IconHome aria-hidden="true" />
              <span className="sr-only">Home</span>
            </Link>
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto"
            />
            <SiteHeaderContent />
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <SidebarTrigger />
          </div>
        </header>
        <main className="mx-4 sm:mx-0">{children}</main>
        <SiteFooter />
      </SidebarInset>
    </SidebarProvider>
  )
}
