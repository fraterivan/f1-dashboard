"use client"

import type * as React from "react"
import { usePathname } from "next/navigation"

import { Flag, LayoutDashboard, Trophy, Calendar, Users } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

import { NavMain } from "@/components/nav-main"

function useCurrentSeason() {
  const pathname = usePathname()
  const match = pathname.match(/\/season\/(\d{4})/)
  return match ? match[1] : new Date().getFullYear().toString()
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const currentSeason = useCurrentSeason()

  const navItems = [
    {
      title: "Overview",
      url: `/season/${currentSeason}/overview`,
      icon: LayoutDashboard,
    },
    {
      title: "Standings",
      url: `/season/${currentSeason}/standings`,
      icon: Trophy,
    },
    {
      title: "Calendar",
      url: `/season/${currentSeason}/calendar`,
      icon: Calendar,
    },
    {
      title: "Teams",
      url: `/season/${currentSeason}/teams`,
      icon: Users,
    },
  ]

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="/">
                <Flag className="!size-5" />
                <span className="text-base font-semibold">PitWall</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <Button variant="ghost" asChild size="sm" className="hidden sm:flex">
          <a
            href="https://github.com/fraterivan"
            rel="noopener noreferrer"
            target="_blank"
            className="dark:text-foreground"
          >
            GitHub
          </a>
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
