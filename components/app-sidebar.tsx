"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import {
  IconArticle,
  IconArticleFilled,
  IconAward,
  IconAwardFilled,
  IconChartAreaLine,
  IconChartAreaLineFilled,
  IconFolderOpen,
  IconFolderOpenFilled,
  IconHome,
  IconHomeFilled,
  IconPhoneCall,
  IconPhoneCallFilled,
  IconUser,
  IconUserFilled,
} from "@tabler/icons-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import Link from "next/link"
import { Separator } from "./ui/separator"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Home",
      url: "/",
      icon: <IconHome />,
      activeIcon: <IconHomeFilled />,
    },
    {
      title: "About",
      url: "/about",
      icon: <IconUser />,
      activeIcon: <IconUserFilled />,
    },
    {
      title: "Achievements",
      url: "/achievements",
      icon: <IconAward />,
      activeIcon: <IconAwardFilled />,
    },
    {
      title: "Statistics",
      url: "/statistics",
      icon: <IconChartAreaLine />,
      activeIcon: <IconChartAreaLineFilled />,
    },
    {
      title: "Projects",
      url: "/projects",
      icon: <IconFolderOpen />,
      activeIcon: <IconFolderOpenFilled />,
    },
    {
      title: "Posts",
      url: "/posts",
      icon: <IconArticle />,
      activeIcon: <IconArticleFilled />,
    },
    {
      title: "Contacts",
      url: "/contacts",
      icon: <IconPhoneCall />,
      activeIcon: <IconPhoneCallFilled />,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="floating" {...props}>
      <SidebarHeader className="flex flex-col items-center justify-center">
        <Avatar className="size-35 transition-all group-data-[collapsible=icon]:size-8">
          <AvatarImage src="/avatars/shadcn.jpg" alt="twizzcode" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Link href="/">
          <h2 className="text-lg font-medium transition-all group-data-[collapsible=icon]:hidden group-data-[collapsible=icon]:text-[1px] lg:text-xl">
            Twizz Code 🍉
          </h2>
        </Link>
        {/*<TeamSwitcher teams={data.teams} />*/}
      </SidebarHeader>
      <Separator className="my-4 group-data-[collapsible=icon]:my-0" />
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
