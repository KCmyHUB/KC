import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell } from '../../components/layout/AppShell'
import { LiveTicker, Card, Badge, Btn, SectionHeader, StatPill, Avatar } from '../../components/ui'
import { Calendar, CheckCircle, Users, ChevronRight } from 'lucide-react'

export default function PlayerHome() {
  const navigate = useNavigate()
  const { mock } = useApp()
  const { user, liveUpdates, upcomingFixtures, standings, teams } = mock

  const myTeam = teams[0] // Katy A
  const myFixtures = upcomingFixtures.slice(0, 2)

  return (
    <AppShell>
      {/* Live Ticker */}
      <LiveTicker updates={liveUpdates} />

      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Welcome back 👋</p>
          <h1 className="text-xl font-extrabold text-gray-900">{user.name}</h1>
        </div>
        <Avatar initials="AC" size="md" />
      </div>

      <div className="px-5 space-y-5 pb-4">
        {/* My Team Card */}
        <Card className="p-4" onClick={() => navigate('/player/team')}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-court-700 rounded-xl flex items-center justify-center text-ball font-bold text-sm">
              KA
            </div>
            <div>
              <p className="font-bold text-gray-900">{myTeam.name}</p>
              <p className="text-xs text-gray-500">Spring 2026 Season</p>
            </div>
            <Badge status="active" dot className="ml-auto">Active</Badge>
          </div>
          <div className="flex gap-3">
            <StatPill label="Wins" value="5" />
            <StatPill label="Losses" value="1" />
            <StatPill label="Pts" value="15" />
            <StatPill label="Rank" value="#1" />
          </div>
        </Card>

        {/* Availability CTA */}
        <Card className="p-4 border-l-4 border-l-amber-400 bg-amber-50 border-amber-100">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-amber-900 text-[15px]">Confirm your availability</p>
              <p className="text-sm text-amber-700 mt-0.5">Round 4 lineup is being built. Let your Captain know.</p>
            </div>
          </div>
          <Btn variant="accent" size="sm" className="mt-3 w-full" onClick={() => navigate('/player/availability')}>
            Set Availability
          </Btn>
        </Card>

        {/* Upcoming Fixtures */}
        <div className="space-y-3">
          <SectionHeader
            title="Upcoming Fixtures"
            actionLabel="View all"
            action={() => navigate('/player/schedule')}
          />
          {myFixtures.map(f => (
            <Card key={f.id} className="p-4" onClick={() => navigate(`/match/${f.id}`)}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-court-50 rounded-xl flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-court-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{f.matchup}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Line {f.line}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {f.date} · {f.time} {f.venue !== 'TBD' ? `· ${f.venue}` : ''}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge status={f.status}>{f.status === 'confirmed' ? 'Confirmed' : f.status === 'pending' ? 'Pending' : 'Awaiting'}</Badge>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* League Standings Preview */}
        <div className="space-y-3">
          <SectionHeader
            title="League Standings"
            actionLabel="Full table"
            action={() => navigate('/standings')}
          />
          <Card className="overflow-hidden">
            <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-x-3 gap-y-0 text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-2 border-b border-gray-50">
              <span>#</span><span>Team</span><span>W</span><span>L</span><span>Pts</span>
            </div>
            {standings.map(row => (
              <div
                key={row.rank}
                className={`grid grid-cols-[auto_1fr_auto_auto_auto] gap-x-3 items-center px-4 py-3 border-b border-gray-50 last:border-0 ${row.team === myTeam.name ? 'bg-court-50' : ''}`}
              >
                <span className="text-sm font-bold text-gray-400 w-4">{row.rank}</span>
                <span className={`text-sm font-semibold truncate ${row.team === myTeam.name ? 'text-court-800' : 'text-gray-800'}`}>{row.team}</span>
                <span className="text-sm text-gray-600">{row.w}</span>
                <span className="text-sm text-gray-600">{row.l}</span>
                <span className="text-sm font-bold text-court-700">{row.pts}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
