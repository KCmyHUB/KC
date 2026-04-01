import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell } from '../../components/layout/AppShell'
import { LiveTicker, Card, Badge, Btn, SectionHeader, Avatar } from '../../components/ui'
import { Zap, ClipboardList, Calendar, AlertCircle, ChevronRight, CheckCircle, Clock } from 'lucide-react'

export default function CaptainHome() {
  const navigate = useNavigate()
  const { mock } = useApp()
  const { user, liveUpdates, upcomingFixtures, lineup } = mock

  const pendingFixtures = upcomingFixtures.filter(f => f.status !== 'confirmed')
  const lineupPublished = lineup.filter(l => l.assigned).length

  return (
    <AppShell>
      <LiveTicker updates={liveUpdates} />

      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Captain Dashboard</p>
          <h1 className="text-xl font-extrabold text-gray-900">Katy A</h1>
        </div>
        <Avatar initials="AC" size="md" color={2} />
      </div>

      <div className="px-5 space-y-5 pb-4">
        {/* Live Score CTA */}
        <Card className="p-4 bg-gradient-to-r from-court-800 to-court-700 text-white border-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-ball/20 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-ball" />
            </div>
            <div>
              <p className="font-bold">Live Score Update</p>
              <p className="text-court-300 text-xs">Line 1 in progress · 2 min ago</p>
            </div>
            <Badge status="live" className="ml-auto border-red-400">LIVE</Badge>
          </div>
          <div className="bg-court-900/40 rounded-xl p-3 mb-3">
            <p className="text-sm font-semibold">Alex Chen — Line 1</p>
            <p className="text-2xl font-extrabold text-ball mt-1">6–4, 3–2*</p>
          </div>
          <Btn variant="accent" size="full" onClick={() => navigate('/captain/live')}>
            Update Live Score
          </Btn>
        </Card>

        {/* Action Items */}
        {pendingFixtures.length > 0 && (
          <Card className="p-4 border-l-4 border-l-amber-400">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <p className="font-semibold text-gray-900 text-sm">Action needed</p>
              <Badge status="pending" className="ml-auto">{pendingFixtures.length} pending</Badge>
            </div>
            <p className="text-sm text-gray-600">
              {pendingFixtures.length} fixture{pendingFixtures.length > 1 ? 's' : ''} need time & venue confirmation before the deadline.
            </p>
            <Btn variant="secondary" size="sm" className="mt-3 w-full" onClick={() => navigate('/captain/fixtures')}>
              Coordinate Fixtures
            </Btn>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Lineup Builder', desc: `${lineupPublished}/6 assigned`, icon: ClipboardList, path: '/captain/lineup', color: 'bg-violet-50 text-violet-600' },
            { label: 'Score Entry',    desc: 'Record match results',           icon: CheckCircle,   path: '/captain/score',   color: 'bg-emerald-50 text-emerald-600' },
            { label: 'Fixtures',       desc: `${pendingFixtures.length} pending`, icon: Calendar, path: '/captain/fixtures', color: 'bg-amber-50 text-amber-600' },
            { label: 'Live Broadcast', desc: 'Update team ticker',             icon: Zap,           path: '/captain/live',    color: 'bg-red-50 text-red-600' },
          ].map(({ label, desc, icon: Icon, path, color }) => (
            <Card key={label} className="p-4" onClick={() => navigate(path)}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-semibold text-gray-900 text-sm">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
            </Card>
          ))}
        </div>

        {/* Upcoming Fixtures */}
        <div className="space-y-3">
          <SectionHeader title="Upcoming Fixtures" actionLabel="View all" action={() => navigate('/captain/fixtures')} />
          {upcomingFixtures.slice(0, 3).map(f => (
            <Card key={f.id} className="p-4" onClick={() => navigate(`/match/${f.id}`)}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-court-50 rounded-lg flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-court-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{f.matchup}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Line {f.line} · {f.date} {f.time !== 'TBD' ? `· ${f.time}` : ''}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge status={f.status}>{f.status === 'confirmed' ? '✓' : '…'}</Badge>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
