"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"
import { END_YEAR, START_YEAR } from "@/lib/ranking-years"
const LATEST_VALUE = "latest"

const yearOptions = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, index) => (END_YEAR - index).toString())

function getYearValue(pathname: string | null): string {
  if (!pathname) return LATEST_VALUE

  const match = pathname.match(/^\/(?:ranking\/)?(\d{4})/)
  const matchedYear = match ? Number(match[1]) : null

  if (matchedYear && matchedYear >= START_YEAR && matchedYear <= END_YEAR) {
    return matchedYear.toString()
  }

  return LATEST_VALUE
}

export function YearSelect() {
  const router = useRouter()
  const pathname = usePathname()
  const selectedValue = React.useMemo(() => getYearValue(pathname), [pathname])

  const handleChange = React.useCallback(
    (value: string) => {
      if (value === selectedValue) return

      if (value === LATEST_VALUE) {
        router.push("/ranking")
        return
      }

      router.push(`/ranking/${value}`)
    },
    [router, selectedValue],
  )

  return (
    <div className="flex flex-col items-end gap-1 text-right">
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">Season</span>
      <Select value={selectedValue} onValueChange={handleChange}>
        <SelectTrigger className="w-44 justify-between rounded-full border-primary/30 bg-muted/40 pl-4 text-sm font-semibold">
          <SelectValue placeholder="Select a year" />
        </SelectTrigger>
        <SelectContent className="max-h-72 w-48">
          <SelectItem value={LATEST_VALUE}>Latest</SelectItem>
          <SelectSeparator />
          {yearOptions.map((year) => (
            <SelectItem key={year} value={year}>
              {year}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
