import type { Metadata } from "next"
import { IconHome } from "@tabler/icons-react"

import { AppSidebar } from "@/components/app-sidebar"
import { GoogleAnalyticsTracker } from "@/components/google-analytics-tracker"
import Link from "@/components/navigation-link"
import { PageMotion } from "@/components/page-motion"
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
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/seo"
import { getTrackedAnalyticsWebsite } from "@/lib/google-analytics"

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: "Muhammad Yafi' Taqiyuddin", url: "/about" }],
  creator: "Muhammad Yafi' Taqiyuddin",
  publisher: siteName,
  keywords: [
    "Muhammad Yafi Taqiyuddin",
    "Twizzcode",
    "Software Engineer",
    "Web Developer",
    "Mobile Developer",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const trackedWebsite = await getTrackedAnalyticsWebsite()

  return (
    <>
      <SidebarProvider className="mx-auto max-w-5xl">
        <AppSidebar className="app-enter-sidebar z-20 data-[side=left]:left-[max(0px,calc((100vw-64rem)/2))]" />
        <SidebarInset>
          <div
            aria-hidden="true"
            className="pointer-events-none sticky top-0 z-10 -mb-20 h-20 bg-linear-to-b from-background/70 via-background/45 to-transparent"
          />
          <header className="app-enter-header sticky top-4 z-20 mx-4 flex h-14 items-center justify-between rounded-xl border bg-sidebar px-4 md:ml-0">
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
          <main className="mx-4 md:ml-0">
            <PageMotion>{children}</PageMotion>
          </main>
          <SiteFooter />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-20 bg-linear-to-t from-background/70 via-background/45 to-transparent md:right-[max(1rem,calc((100vw-64rem)/2))] md:left-[max(0px,calc((100vw-64rem)/2+var(--sidebar-width)))] group-has-data-[collapsible=icon]/sidebar-wrapper:md:left-[max(0px,calc((100vw-64rem)/2+var(--sidebar-width-icon)+1rem))]"
          />
        </SidebarInset>
      </SidebarProvider>
      {trackedWebsite && (
        <GoogleAnalyticsTracker measurementId={trackedWebsite.measurementId} />
      )}
    </>
  )
}
