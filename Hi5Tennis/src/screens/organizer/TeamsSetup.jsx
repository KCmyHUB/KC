import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn, Avatar, SectionHeader } from '../../components/ui'
import { UserPlus, ChevronRight, Send, Check } from 'lucide-react'

export default function TeamsSetup() {
  const navigate = useNavigate()
  const { mock } = useApp()
  const { teams } = mock

  const captainStatus = [
    { accepted: true,  name: 'Alex Chen'  },
    { accepted: true,  name: 'Maria Lopez'},
    { accepted: false, name: '—'          },
    { accepted: false, name: '—'          },
  ]

  return (
    <AppShell>
      <Header title="Teams & Captains" right={
        <Btn variant="secondary" size="xs">+ Add Team</Btn>
      } />

      <div className="px-5 py-4 space-y-4">
        <div className="bg-court-50 rounded-xl p-3 text-sm text-court-800">
          <strong>{captainStatus.filter(c => c.accepted).length}/{teams.length}</strong> Captains have accepted their invite.
        </div>

        {teams.map((team, i) => {
          const cap = captainStatus[i]
          return (
            <Card key={team.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-court-700 rounded-xl flex items-center justify-center text-ball font-bold shrink-0">
                  {team.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{team.name}</p>
                  <p className="text-xs text-gray-500">{team.players} players</p>
                </div>
                <Badge status="active" dot>Active</Badge>
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Captain</p>
                  {cap.accepted
                    ? <Badge status="confirmed"><Check className="w-3 h-3" /> Accepted</Badge>
                    : <Badge status="pending">Invite Pending</Badge>
                  }
                </div>
                <div className="flex items-center gap-2">
                  <Avatar initials={cap.name.split(' ').map(n => n[0]).join('') || '?'} size="sm" color={i} />
                  <span className="text-sm font-medium text-gray-900">{cap.accepted ? cap.name : 'Awaiting invite acceptance'}</span>
                  {!cap.accepted && (
                    <Btn variant="secondary" size="xs" className="ml-auto">
                      <Send className="w-3 h-3" /> Resend
                    </Btn>
                  )}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 mt-2 flex gap-2">
                <Btn variant="ghost" size="xs">View Roster</Btn>
                <Btn variant="ghost" size="xs">Edit Team</Btn>
                <Btn variant="ghost" size="xs" className="ml-auto text-amber-600">Invite Captain</Btn>
              </div>
            </Card>
          )
        })}

        <Card className="p-4 border-dashed border-2 border-gray-200 bg-gray-50/50">
          <button className="w-full flex items-center gap-3 text-gray-400">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-600">Add another team</p>
              <p className="text-xs text-gray-400">Create team and invite Captain</p>
            </div>
          </button>
        </Card>
      </div>
    </AppShell>
  )
}
