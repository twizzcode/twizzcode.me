import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { AdminSidebar } from "@/components/admin-sidebar"
import { PageMotion } from "@/components/page-motion"
import { ThemeToggle } from "@/components/theme-provider"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: { absolute: "Admin" },
  robots: { index: false, follow: false, noarchive: true, nocache: true },
}

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) redirect("/login")
  if (session.user.role !== "admin") redirect("/")

  return (
    <SidebarProvider className="mx-auto max-w-5xl">
      <AdminSidebar className="app-enter-sidebar z-20 data-[side=left]:left-[max(0px,calc((100vw-64rem)/2))]" />
      <SidebarInset>
        <header className="app-enter-header sticky top-4 z-20 mx-4 flex h-14 items-center justify-between rounded-xl border bg-sidebar px-4 md:ml-0">
          <span className="text-sm font-semibold">Admin</span>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <SidebarTrigger />
          </div>
        </header>
        <main className="mx-4 md:ml-0">
          <PageMotion>{children}</PageMotion>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
