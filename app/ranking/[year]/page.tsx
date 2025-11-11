import { notFound } from "next/navigation"
import YearPicker from "../YearPicker"
import SeasonDashboard from "@/components/season-dashboard"
import { END_YEAR, START_YEAR, YEARS } from "@/lib/ranking-years"

type PageProps = {
  params: {
    year: string
  }
}

export function generateStaticParams() {
  return YEARS.map((year) => ({ year: year.toString() }))
}

export default function RankingYearPage({ params }: PageProps) {
  const yearNumber = Number(params.year)

  if (!Number.isInteger(yearNumber) || yearNumber < START_YEAR || yearNumber > END_YEAR) {
    notFound()
  }

  return (
    <>
      <section className="bg-background/90 py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-6 space-y-2 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">Season Navigator</p>
            <h1 className="text-3xl font-black">{yearNumber}年の年間ランキング</h1>
            <p className="text-sm text-muted-foreground">
              セ・パ両リーグの打撃／投球指標を6つの帯で閲覧できます。下のセレクターから別の年度にも遷移可能です。
            </p>
          </div>
          <YearPicker currentYear={yearNumber} />
        </div>
      </section>

      <SeasonDashboard activeYear={yearNumber} />
    </>
  )
}
