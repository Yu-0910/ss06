"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

export const START_YEAR = 1950
export const END_YEAR = 2025
export const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, index) => END_YEAR - index)

type YearPickerProps = {
  currentYear?: number
}

export default function YearPicker({ currentYear }: YearPickerProps) {
  const router = useRouter()
  const [selectedValue, setSelectedValue] = React.useState(currentYear ? String(currentYear) : "")

  React.useEffect(() => {
    setSelectedValue(currentYear ? String(currentYear) : "")
  }, [currentYear])

  const handleSelect = React.useCallback(
    (value: string) => {
      if (!value) return
      setSelectedValue(value)
      router.push(`/ranking/${value}`)
    },
    [router],
  )

  return (
    <section className="rounded-3xl border border-border bg-card/70 p-6 shadow-sm">
      <div className="flex flex-col gap-2 border-b border-dashed pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">Season Selector</p>
        <h2 className="text-2xl font-black">年度を選択</h2>
        <p className="text-sm text-muted-foreground">
          1950年から2025年までのシーズンをタップして、ランキングページへ移動できます。
        </p>
      </div>

      <div className="mt-6 space-y-6">
        <div className="md:hidden">
          <Select value={selectedValue || undefined} onValueChange={handleSelect}>
            <SelectTrigger className="w-full rounded-2xl border border-primary/40 bg-background/70">
              <SelectValue placeholder="年度を選択してください" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {YEARS.map((year) => (
                <SelectItem key={year} value={String(year)}>
                  {year}年
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="hidden gap-3 md:grid md:grid-cols-4 lg:grid-cols-6">
          {YEARS.map((year) => {
            const isActive = currentYear === year
            return (
              <Link
                key={year}
                href={`/ranking/${year}`}
                className={cn(
                  "rounded-xl border px-3 py-2 text-center text-sm font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10",
                  isActive
                    ? "border-yellow-400 bg-yellow-50 text-yellow-900 shadow-inner dark:bg-yellow-400/20"
                    : "border-border bg-background/60",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {year}年
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
