import { useNavigate } from 'react-router-dom'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Avatar, SectionHeader, Btn } from '../../components/ui'
import { Phone, Mail, UserPlus, Shield } from 'lucide-react'

const players = [
  { id: 'p1', name: 'Alex Chen',  initials: 'AC', role: 'player', available: true,  color: 0 },
  { id: 'p2', name: 'Tom Baker',  initials: 'TB', role: 'player', available: true,  color: 1 },
  { id: 'p3', name: 'Jin Park',   initials: 'JP', role: 'player', available: false, color: 2 },
  { id: 'p4', name: 'Mark Davis', initials: 'MD', role: 'player', available: true,  color: 3 },
  { id: 'p5', name: 'Ryan Lee',   initials: 'RL', role: 'player', available: null,  color: 4 },
  { id: 'p6', name: 'Chris Hall', initials: 'CH', role: 'player', available: null,  color: 1 },
]

export default function MyTeam() {
  const navigate = useNavigate()

  return (
    <AppShell>
      <Header title="Katy A" back />

      {/* Team Banner */}
      <div className="bg-court-800 px-5 py-5 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 bg-ball rounded-2xl flex items-center justify-center font-extrabold text-gray-900 text-xl">KA</div>
          <div>
            <h2 className="font-extrabold text-lg">Katy A</h2>
            <p className="text-court-300 text-sm">Captain: Alex Chen · Spring 2026</p>
          </div>
        </div>
        <div className="flex gap-3">
          {[['5', 'Wins'], ['1', 'Loss'], ['15', 'Points'], ['#1', 'Rank']].map(([v, l]) => (
            <div key={l} className="flex-1 bg-court-700/50 rounded-xl py-2 text-center">
              <p className="font-extrabold text-lg text-ball">{v}</p>
              <p className="text-[10px] text-court-300 uppercase tracking-wide">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 py-5 space-y-5">
        {/* Roster */}
        <div className="space-y-3">
          <SectionHeader title={`Roster (${players.length})`} />
          {players.map((p, i) => (
            <Card key={p.id} className="p-4">
              <div className="flex items-center gap-3">
                <Avatar initials={p.initials} size="md" color={p.color} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-[15px]">{p.name}</span>
                    {i === 0 && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded-full">
                        <Shield className="w-2.5 h-2.5" /> CAPTAIN
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Player · Katy A</p>
                </div>
                <Badge
                  status={p.available === true ? 'confirmed' : p.available === false ? 'live' : 'pending'}
                  dot
                >
                  {p.available === true ? 'Available' : p.available === false ? 'Unavailable' : 'Pending'}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        {/* Invite placeholder */}
        <Card className="p-4 border-dashed border-2 border-gray-200 bg-gray-50/50">
          <div className="flex items-center gap-3 text-gray-400">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-600">Invite a player</p>
              <p className="text-xs text-gray-400">Share your team invite link</p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
