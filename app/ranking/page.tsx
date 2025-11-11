import YearPicker from "./YearPicker"
import { END_YEAR, START_YEAR } from "@/lib/ranking-years"

export default function RankingLandingPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12">
      <header className="space-y-4 rounded-3xl border border-border bg-card/80 p-8 text-center shadow-sm sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.45em] text-muted-foreground">Ranking Hub</p>
        <h1 className="text-3xl font-black sm:text-4xl">年度別ランキングを選ぶ</h1>
        <p className="text-sm text-muted-foreground">
          {START_YEAR}年から{END_YEAR}年までのNPBシーズンを用意しました。モバイルはセレクト、デスクトップはグリッドから好きな年度を選んでください。
        </p>
      </header>

      <YearPicker />
    </main>
  )
}
