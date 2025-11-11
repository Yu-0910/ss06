import Link from "next/link"
import { notFound } from "next/navigation"

const categories = [
  { id: "ops", name: "OPS", description: "出塁率+長打率" },
  { id: "avg", name: "打率", description: "AVG" },
  { id: "hr", name: "本塁打", description: "HR" },
  { id: "rbi", name: "打点", description: "RBI" },
  { id: "sb", name: "盗塁", description: "SB" },
  { id: "obp", name: "出塁率", description: "OBP" },
  { id: "slg", name: "長打率", description: "SLG" },
  { id: "hits", name: "安打", description: "H" },
  { id: "runs", name: "得点", description: "R" },
  { id: "games", name: "試合数", description: "G" },
]

function generateRankingData(categoryId: string) {
  return Array.from({ length: 20 }, (_, i) => ({
    rank: i + 1,
    player: `選手${i + 1}`,
    team: ["阪神", "巨人", "ヤクルト", "広島", "横浜"][i % 5],
    value: Math.random().toFixed(3),
    category: categoryId,
  }))
}

type PageProps = {
  params: {
    category: string
  }
}

export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.id,
  }))
}

export default function CategoryPage({ params }: PageProps) {
  const categoryId = params.category?.toLowerCase()
  const category = categories.find((cat) => cat.id === categoryId)

  if (!category) {
    notFound()
  }

  const ranking = generateRankingData(category.id)

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white">
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="mb-10 border-l-4 border-yellow-400 pl-4">
          <p className="text-xs uppercase tracking-[0.4em] text-yellow-200">Ranking Detail</p>
          <h1 className="text-3xl font-black tracking-wide">{category.name} ランキング</h1>
          <p className="text-sm text-slate-300">{category.description}</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/ranking/category/${cat.id}`}
              className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide transition ${
                cat.id === category.id ? "border-yellow-400 bg-yellow-400/10 text-yellow-200" : "border-slate-700 text-slate-200 hover:border-yellow-300 hover:text-white"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-black/60">
          <table className="min-w-full divide-y divide-slate-800 text-sm">
            <thead className="bg-slate-900/70">
              <tr>
                <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Rank</th>
                <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Player</th>
                <th className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Team</th>
                <th className="px-3 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">{category.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60">
              {ranking.map((row) => (
                <tr key={`${category.id}-${row.rank}`} className="hover:bg-yellow-400/5">
                  <td className="px-3 py-3 text-left font-black text-yellow-300">{row.rank}</td>
                  <td className="px-3 py-3 text-left font-semibold">{row.player}</td>
                  <td className="px-3 py-3 text-left text-sm text-slate-300">{row.team}</td>
                  <td className="px-3 py-3 text-right font-mono text-lg text-yellow-200">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
