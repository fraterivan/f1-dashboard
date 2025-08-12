"use client"

import { useRouter, usePathname } from "next/navigation"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ThemeToggle } from "@/components/theme-toggle"
import { useEffect, useState } from "react"

const currentYear = new Date().getFullYear()
const seasons = Array.from({ length: currentYear - 1950 + 1 }, (_, i) => currentYear - i)

function useCurrentSeason() {
  const pathname = usePathname()
  const match = pathname.match(/\/season\/(\d{4})/)
  return match ? match[1] : currentYear.toString()
}

export function SiteHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const currentSeason = useCurrentSeason()
  const [selectedSeason, setSelectedSeason] = useState(currentSeason)

  useEffect(() => {
    setSelectedSeason(currentSeason)
  }, [currentSeason])

  const handleSeasonChange = (newSeason: string) => {
    setSelectedSeason(newSeason)
    // Extract the current page from pathname and navigate to the same page in the new season
    const currentPage = pathname.split("/").pop() || "overview"
    router.push(`/season/${newSeason}/${currentPage}`)
  }

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
        <h1 className="text-base font-medium">Formula 1 {selectedSeason} Championship</h1>

        <div className="flex items-center gap-2 ml-auto">
          <label htmlFor="season-select" className="text-sm font-medium">
            Season:
          </label>
          <Select value={selectedSeason} onValueChange={handleSeasonChange}>
            <SelectTrigger id="season-select" className="w-[120px]">
              <SelectValue placeholder="Select season" />
            </SelectTrigger>
            <SelectContent>
              {seasons.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
