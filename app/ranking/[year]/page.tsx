import { notFound } from "next/navigation"
import YearPicker from "../YearPicker"
import { END_YEAR, START_YEAR, YEARS } from "@/lib/ranking-years"

type PageProps = {
  params: {
    year: string
  }
}

type MetricCard = {
  label: string
  value: string
  description: string
}

const METRIC_TEMPLATES: Array<Omit<MetricCard, "value"> & { compute: (year: number) => string }> = [
  {
    label: "OPSトップ",
    description: "リーグを代表する主軸打者の指標。",
    compute: (year) => (0.9 + ((year - START_YEAR) % 12) * 0.004).toFixed(3),
  },
  {
    label: "本塁打王",
    description: "シーズン最多本塁打の目安。",
    compute: (year) => `${35 + ((year - START_YEAR) % 18)}本`,
  },
  {
    label: "打点王",
    description: "勝負強さを示す打点数。",
    compute: (year) => `${96 + ((year - START_YEAR) % 15)}点`,
  },
]

function getMetricCards(year: number): MetricCard[] {
  return METRIC_TEMPLATES.map((template) => ({
    label: template.label,
    description: template.description,
    value: template.compute(year),
  }))
}

export function generateStaticParams() {
  return YEARS.map((year) => ({ year: year.toString() }))
}

export default function RankingYearPage({ params }: PageProps) {
  const yearNumber = Number(params.year)

  if (!Number.isInteger(yearNumber) || yearNumber < START_YEAR || yearNumber > END_YEAR) {
    notFound()
  }

  const metrics = getMetricCards(yearNumber)

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
      <YearPicker currentYear={yearNumber} />

      <section className="space-y-6 rounded-3xl border border-border bg-card/90 p-6 shadow-sm">
        <div className="space-y-3 border-b border-dashed pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">Ranking Overview</p>
          <h1 className="text-3xl font-black">{yearNumber}年 シーズン概要</h1>
          <p className="text-sm text-muted-foreground">
            {yearNumber}年の主要打撃ランキングをダイジェストで表示しています。モバイルはセレクト、デスクトップはグリッドから他の年度へ切り替えられます。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center transition hover:border-primary hover:bg-primary/10"
            >
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">{metric.label}</p>
              <p className="mt-3 text-3xl font-bold text-primary">{metric.value}</p>
              <p className="mt-2 text-xs text-muted-foreground">{metric.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-2xl border border-border bg-background/70 p-5">
          <h2 className="text-xl font-semibold">今後のアップデート</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>ポジション別・指標別ランキングの追加表示。</li>
            <li>選手カードと連動した詳細プロフィールの表示。</li>
            <li>実データ連携後に年間推移グラフを自動生成予定。</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
