import Link from "next/link"
import { cn } from "@/lib/utils"

export const START_YEAR = 1950
export const END_YEAR = 2025

const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, index) => END_YEAR - index)

type YearSidebarProps = {
  activeYear?: number
}

export function YearSidebar({ activeYear }: YearSidebarProps) {
  return (
    <aside className="w-full max-w-xs rounded-2xl border border-border bg-card/60 p-4 shadow-sm">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Ranking</p>
        <h2 className="text-xl font-bold">年度一覧</h2>
      </div>

      <div className="max-h-[70vh] overflow-y-auto pr-1">
        <ul className="space-y-2 text-sm font-semibold">
          {YEARS.map((year) => {
            const isActive = year === activeYear
            return (
              <li key={year}>
                <Link
                  href={`/ranking/${year}`}
                  className={cn(
                    "flex items-center justify-between rounded-lg border px-3 py-2 transition",
                    "hover:border-primary/70 hover:bg-primary/5",
                    isActive && "border-yellow-400 bg-yellow-50 text-yellow-900 shadow-inner dark:bg-yellow-400/20",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{year}年</span>
                  {isActive && <span className="text-xs font-bold text-yellow-600">表示中</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}

export default YearSidebar
