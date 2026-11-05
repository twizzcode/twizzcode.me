"use client"

import * as React from "react"
import {
  IconArticle,
  IconArticleFilled,
  IconHome,
  IconHomeFilled,
  IconPhoneCall,
  IconPhoneCallFilled,
  IconFolderOpen,
  IconFolderOpenFilled,
  IconAward,
  IconAwardFilled,
  IconChartBar,
  IconChartAreaFilled,
  IconUser,
  IconUserFilled,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"

const adminNavigation = [
  {
    title: "Home",
    url: "/admin",
    icon: <IconHome />,
    activeIcon: <IconHomeFilled />,
    exact: true,
  },
  {
    title: "About",
    url: "/admin/about",
    icon: <IconUser />,
    activeIcon: <IconUserFilled />,
  },
  {
    title: "Achievements",
    url: "/admin/achievements",
    icon: <IconAward />,
    activeIcon: <IconAwardFilled />,
  },
  {
    title: "Analytics",
    url: "/admin/analytics",
    icon: <IconChartBar />,
    activeIcon: <IconChartAreaFilled />,
  },
  {
    title: "Projects",
    url: "/admin/projects",
    icon: <IconFolderOpen />,
    activeIcon: <IconFolderOpenFilled />,
  },
  {
    title: "Posts",
    url: "/admin/posts",
    icon: <IconArticle />,
    activeIcon: <IconArticleFilled />,
  },
  {
    title: "Contact",
    url: "/admin/contact",
    icon: <IconPhoneCall />,
    activeIcon: <IconPhoneCallFilled />,
  },
]

export function AdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="floating" {...props}>
      <SidebarHeader className="flex flex-col items-center justify-center">
        <Avatar className="size-35 transition-all group-data-[collapsible=icon]:size-8">
          <AvatarImage src="/yafi.webp" alt="Yafi" />
          <AvatarFallback>YF</AvatarFallback>
        </Avatar>
        <h2 className="text-lg font-medium transition-all group-data-[collapsible=icon]:hidden group-data-[collapsible=icon]:text-[1px] lg:text-xl">
          Twizz Code 🍉
        </h2>
      </SidebarHeader>
      <Separator className="my-4 group-data-[collapsible=icon]:my-0" />
      <SidebarContent>
        <NavMain items={adminNavigation} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
