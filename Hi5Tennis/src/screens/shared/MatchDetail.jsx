import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn } from '../../components/ui'
import { MapPin, Clock, User, ChevronRight, MessageSquare } from 'lucide-react'

const matchData = {
  f1: {
    id: 'f1', round: 3, line: 1,
    home: 'Katy A', away: 'Sugar Land B',
    status: 'confirmed',
    date: 'Mar 29, 2026', time: '10:00 AM',
    venue: 'Katy Sports Park', court: 'Court 3',
    players: { home: 'Alex Chen', away: 'Jose Martinez' },
  },
  f2: {
    id: 'f2', round: 3, line: 2,
    home: 'Katy A', away: 'Sugar Land B',
    status: 'pending',
    date: 'Mar 30, 2026', time: 'TBD',
    venue: 'TBD', court: '',
    players: { home: 'Tom Baker', away: 'Kevin Park' },
    proposals: [
      { by: 'Maria Lopez', date: 'Mar 30', time: '10:00 AM', venue: 'First Colony Park', status: 'pending' }
    ],
  },
}

export default function MatchDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { role } = useApp()
  const match = matchData[id] ?? matchData['f1']

  return (
    <AppShell showNav={false}>
      <Header
        title={`Round ${match.round} · Line ${match.line}`}
        back
        right={<Badge status={match.status}>{match.status}</Badge>}
      />

      {/* Teams Banner */}
      <div className="bg-court-800 text-white px-5 py-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 text-center">
            <p className="font-extrabold text-lg">{match.home}</p>
            <p className="text-court-300 text-sm mt-0.5">{match.players.home}</p>
          </div>
          <div className="px-3 py-1.5 bg-ball/20 rounded-xl">
            <p className="text-ball font-bold text-sm">VS</p>
          </div>
          <div className="flex-1 text-center">
            <p className="font-extrabold text-lg">{match.away}</p>
            <p className="text-court-300 text-sm mt-0.5">{match.players.away}</p>
          </div>
        </div>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* Fixture Details */}
        <Card className="p-4 space-y-3">
          <p className="font-semibold text-gray-900 text-sm">Fixture Details</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>{match.date} · {match.time}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{match.venue}{match.court ? ` · ${match.court}` : ''}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <User className="w-4 h-4 text-gray-400" />
              <span>{match.players.home} vs {match.players.away}</span>
            </div>
          </div>
        </Card>

        {/* Proposals */}
        {match.proposals?.length > 0 && (
          <Card className="p-4 space-y-3">
            <p className="font-semibold text-gray-900 text-sm">Coordination Proposals</p>
            {match.proposals.map((p, i) => (
              <div key={i} className="bg-amber-50 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-gray-600">By {p.by}</p>
                  <Badge status="pending">Pending</Badge>
                </div>
                <p className="text-sm font-semibold text-gray-900">{p.date} · {p.time}</p>
                <p className="text-sm text-gray-600 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {p.venue}
                </p>
                {(role === 'captain' || role === 'player') && (
                  <div className="flex gap-2 pt-1">
                    <Btn variant="primary" size="xs" className="flex-1">Accept</Btn>
                    <Btn variant="secondary" size="xs" className="flex-1">Counter</Btn>
                    <Btn variant="ghost" size="xs"><MessageSquare className="w-3.5 h-3.5" /></Btn>
                  </div>
                )}
              </div>
            ))}
          </Card>
        )}

        {/* Status-based CTA */}
        {match.status === 'confirmed' && (
          <Card className="p-4 bg-emerald-50 border-emerald-200 space-y-2">
            <p className="font-semibold text-emerald-800 text-sm">Fixture Confirmed</p>
            <p className="text-sm text-emerald-700">All set! Show up at {match.time} · {match.venue}</p>
            {role === 'captain' && (
              <Btn variant="primary" size="sm" className="w-full mt-2" onClick={() => navigate('/captain/score')}>
                Enter Scores After Match
              </Btn>
            )}
          </Card>
        )}

        {match.status === 'pending' && role === 'captain' && (
          <Btn variant="accent" size="full" onClick={() => navigate('/captain/fixtures')}>
            Coordinate This Fixture
          </Btn>
        )}
      </div>
    </AppShell>
  )
}
