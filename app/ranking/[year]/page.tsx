import { notFound } from "next/navigation"
import YearSidebar, { END_YEAR, START_YEAR } from "../YearSidebar"

const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, index) => START_YEAR + index)

type PageProps = {
  params: {
    year: string
  }
}

type HighlightCard = {
  label: string
  value: string
  description: string
}

function getHighlightCards(year: number): HighlightCard[] {
  const seed = year % 7
  return [
    {
      label: "OPS",
      value: (0.75 + seed * 0.01).toFixed(3),
      description: "リーグ平均を上回る攻撃力",
    },
    {
      label: "本塁打",
      value: `${30 + seed}`,
      description: "注目スラッガーの年間本塁打数",
    },
    {
      label: "打点",
      value: `${95 + seed * 2}`,
      description: "勝負強さが光ったシーズン",
    },
  ]
}

export function generateStaticParams() {
  return YEARS.map((year) => ({ year: year.toString() }))
}

export default function RankingYearPage({ params }: PageProps) {
  const yearNumber = Number(params.year)

  if (!Number.isInteger(yearNumber) || yearNumber < START_YEAR || yearNumber > END_YEAR) {
    notFound()
  }

  const cards = getHighlightCards(yearNumber)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row">
      <YearSidebar activeYear={yearNumber} />

      <section className="flex-1 rounded-2xl border border-border bg-card/80 p-6 shadow-sm">
        <div className="border-b border-dashed pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">Season Report</p>
          <h1 className="text-3xl font-black">{yearNumber}年 ランキング</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            現在は <span className="font-semibold text-yellow-600">{yearNumber}年</span> のページを表示しています。左のサイドバーから他の年度を選択できます。
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center transition hover:border-primary hover:bg-primary/10"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{card.label}</p>
              <p className="mt-2 text-3xl font-bold text-primary">{card.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-4 rounded-xl border border-border bg-background/60 p-5">
          <h2 className="text-xl font-bold">注目ポイント</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>OPSや得点圏打率など、主要スタッツでリーグ上位が集結したシーズンです。</li>
            <li>打撃だけでなく、走塁・守備指標も安定しており総合力の高さがうかがえます。</li>
            <li>さらに詳しい選手比較やランキング表は今後追加予定です。</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
