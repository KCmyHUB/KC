import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell } from '../../components/layout/AppShell'
import { Card, Badge, Btn, SectionHeader, ProgressBar, StatPill, Avatar } from '../../components/ui'
import { Users, Calendar, Trophy, Settings, ChevronRight, AlertCircle, Layers } from 'lucide-react'

export default function OrganizerHome() {
  const navigate = useNavigate()
  const { mock } = useApp()
  const { league, teams, standings, verificationSteps } = mock

  const score = verificationSteps.filter(s => s.done).reduce((a, s) => a + s.points, 0)
  const isVerified = score >= 80
  const completedMatches = standings.reduce((a, t) => a + t.w, 0) / 2

  return (
    <AppShell>
      {/* Header */}
      <div className="bg-navy text-white px-5 pt-6 pb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-ball rounded-2xl flex items-center justify-center font-extrabold text-gray-900 text-lg">H5</div>
          <div>
            <h1 className="font-extrabold text-lg leading-tight">{league.name}</h1>
            <p className="text-blue-300 text-sm">{league.season}</p>
          </div>
          <Badge status="verified" className="ml-auto">Verified</Badge>
        </div>
        <div className="flex gap-3">
          <StatPill label="Teams"   value={teams.length.toString()} />
          <StatPill label="Matches" value={completedMatches.toString()} />
          <StatPill label="Active"  value="2" />
          <StatPill label="Round"   value="3" />
        </div>
      </div>

      <div className="px-5 py-5 space-y-5">
        {/* Active Matches */}
        <Card className="p-4 border-l-4 border-l-red-400">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
            <p className="font-semibold text-gray-900 text-sm">2 Active Matches</p>
            <Badge status="live" className="ml-auto">Round 3</Badge>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Katy A vs Sugar Land B · Pearland C vs Cypress D
          </p>
          <Btn variant="secondary" size="sm" className="w-full" onClick={() => navigate('/standings')}>
            View League Standings
          </Btn>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Teams & Captains', icon: Users,    path: '/organizer/teams',    color: 'bg-violet-50 text-violet-600' },
            { label: 'Schedule',          icon: Calendar, path: '/organizer/schedule', color: 'bg-blue-50 text-blue-600'    },
            { label: 'Standings',         icon: Trophy,   path: '/standings',          color: 'bg-court-50 text-court-700'  },
            { label: 'League Settings',   icon: Settings, path: '/organizer/settings', color: 'bg-gray-100 text-gray-600'   },
          ].map(({ label, icon: Icon, path, color }) => (
            <Card key={label} className="p-4" onClick={() => navigate(path)}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-semibold text-gray-900 text-sm">{label}</p>
            </Card>
          ))}
        </div>

        {/* Teams Overview */}
        <div className="space-y-3">
          <SectionHeader title="Teams" actionLabel="Manage" action={() => navigate('/organizer/teams')} />
          {teams.map(team => (
            <Card key={team.id} className="p-4" onClick={() => navigate('/organizer/teams')}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-court-700 rounded-xl flex items-center justify-center text-ball font-bold text-xs shrink-0">
                  {team.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{team.name}</p>
                  <p className="text-xs text-gray-500">{team.captain} · {team.players} players</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge status="active" dot>Active</Badge>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Pending Fixtures escalation */}
        <Card className="p-4 border-l-4 border-l-amber-400">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">Fixture Escalation</p>
              <p className="text-xs text-gray-500 mt-0.5">1 fixture exceeded the coordination deadline. Organizer override available.</p>
            </div>
          </div>
          <Btn variant="danger" size="sm" className="mt-3 w-full">
            Review & Override
          </Btn>
        </Card>
      </div>
    </AppShell>
  )
}
