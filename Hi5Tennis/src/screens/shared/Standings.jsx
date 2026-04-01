import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, SectionHeader } from '../../components/ui'
import { Trophy } from 'lucide-react'
import clsx from 'clsx'

const trophyColors = ['text-yellow-500', 'text-gray-400', 'text-amber-700']

export default function Standings() {
  const { mock } = useApp()
  const { standings, league } = mock

  const detailedStandings = standings.map((row, i) => ({
    ...row, matchesPlayed: row.w + row.l,
    pct: ((row.w / (row.w + row.l)) * 100).toFixed(0),
    trend: i === 0 ? '▲' : i === 1 ? '—' : '▼',
  }))

  return (
    <AppShell>
      <Header title="Standings" />

      {/* League Banner */}
      <div className="bg-court-800 text-white px-5 py-4">
        <p className="text-court-300 text-xs font-medium uppercase tracking-wide">{league.city}</p>
        <h2 className="font-extrabold text-lg mt-0.5">{league.name}</h2>
        <p className="text-court-300 text-sm">{league.season} · Round 3 of 6</p>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* Table Header */}
        <div className="grid grid-cols-[28px_1fr_28px_28px_28px_40px] gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-wide px-2">
          <span>#</span>
          <span>Team</span>
          <span className="text-center">W</span>
          <span className="text-center">L</span>
          <span className="text-center">MP</span>
          <span className="text-right">Pts</span>
        </div>

        {detailedStandings.map((row, i) => (
          <Card
            key={row.rank}
            className={clsx(
              'overflow-hidden',
              i === 0 && 'border-2 border-court-300'
            )}
          >
            <div className="grid grid-cols-[28px_1fr_28px_28px_28px_40px] gap-2 items-center px-4 py-3">
              <div className="flex items-center justify-center">
                {i < 3
                  ? <Trophy className={clsx('w-4 h-4', trophyColors[i])} />
                  : <span className="text-sm font-bold text-gray-400">{row.rank}</span>
                }
              </div>

              <div>
                <p className={clsx('font-bold text-sm', i === 0 ? 'text-court-800' : 'text-gray-900')}>{row.team}</p>
                <p className="text-[10px] text-gray-400">{row.pct}% win rate</p>
              </div>

              <span className="text-sm font-semibold text-center text-emerald-600">{row.w}</span>
              <span className="text-sm font-semibold text-center text-red-500">{row.l}</span>
              <span className="text-sm font-semibold text-center text-gray-500">{row.matchesPlayed}</span>

              <div className="text-right">
                <span className={clsx('text-base font-extrabold', i === 0 ? 'text-court-700' : 'text-gray-700')}>{row.pts}</span>
              </div>
            </div>

            {i === 0 && (
              <div className="bg-court-50 px-4 py-1.5 flex items-center gap-1.5">
                <Trophy className="w-3 h-3 text-yellow-500" />
                <span className="text-[11px] font-semibold text-court-700">League Leader</span>
              </div>
            )}
          </Card>
        ))}

        {/* Recent Results */}
        <SectionHeader title="Recent Results" />
        {[
          { id: 1, home: 'Katy A', away: 'Sugar Land B', score: '4-2', date: 'Mar 22' },
          { id: 2, home: 'Pearland C', away: 'Cypress D', score: '5-1', date: 'Mar 22' },
          { id: 3, home: 'Sugar Land B', away: 'Pearland C', score: '3-3', date: 'Mar 15' },
        ].map(r => (
          <Card key={r.id} className="p-3">
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-gray-400 shrink-0 w-12">{r.date}</span>
              <div className="flex-1 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-gray-900 flex-1 text-right">{r.home}</span>
                <span className="bg-gray-100 text-gray-700 font-bold text-xs px-2 py-1 rounded-lg shrink-0">{r.score}</span>
                <span className="text-sm text-gray-600 flex-1">{r.away}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
