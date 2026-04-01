import { useState } from 'react'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn, SectionHeader } from '../../components/ui'
import { Clock, MapPin, CheckCircle, MessageSquare, AlertCircle, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const fixtures = [
  {
    id: 'f2', line: 2, round: 3, status: 'pending',
    matchup: 'Katy A vs Sugar Land B',
    deadline: 'Mar 28 · 5 PM',
    proposals: [
      { by: 'Maria Lopez (Sugar Land B)', date: 'Mar 30', time: '10:00 AM', venue: 'First Colony Park', status: 'pending' },
    ],
  },
  {
    id: 'f3', line: 1, round: 4, status: 'awaiting',
    matchup: 'Katy A vs Pearland C',
    deadline: 'Apr 2 · 5 PM',
    proposals: [],
  },
  {
    id: 'f4', line: 2, round: 4, status: 'awaiting',
    matchup: 'Katy A vs Pearland C',
    deadline: 'Apr 2 · 5 PM',
    proposals: [],
  },
]

const statusConfig = {
  confirmed: { label: 'Confirmed',     color: 'confirmed' },
  pending:   { label: 'Response Needed', color: 'pending' },
  awaiting:  { label: 'Send Proposal',   color: 'awaiting' },
}

export default function FixtureCoordination() {
  const [selected, setSelected] = useState(null)
  const [showPropose, setShowPropose] = useState(false)
  const [accepted, setAccepted] = useState(new Set())

  const f = fixtures.find(x => x.id === selected)

  if (selected && f) {
    return (
      <AppShell showNav={false}>
        <Header title={`Line ${f.line} Coordination`} back={() => setSelected(null)} />
        <div className="px-5 py-4 space-y-4">
          <div className="bg-gray-50 rounded-2xl p-4 space-y-1">
            <p className="font-semibold text-gray-900">{f.matchup}</p>
            <p className="text-sm text-gray-500">Round {f.round} · Line {f.line}</p>
            <div className="flex items-center gap-1.5 text-amber-600 text-sm mt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Deadline: {f.deadline}</span>
            </div>
          </div>

          <SectionHeader title="Proposals" />

          {f.proposals.length === 0 ? (
            <Card className="p-6 text-center space-y-3">
              <p className="text-gray-500 text-sm">No proposals yet. Send the first one.</p>
              <Btn variant="primary" size="sm" onClick={() => setShowPropose(true)}>
                Send Proposal
              </Btn>
            </Card>
          ) : (
            f.proposals.map((p, i) => (
              <Card key={i} className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Proposed by</p>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">{p.by}</p>
                  </div>
                  <Badge status="pending">Awaiting Response</Badge>
                </div>
                <div className="space-y-1.5 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{p.date} · {p.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{p.venue}</span>
                  </div>
                </div>
                {!accepted.has(i) ? (
                  <div className="flex gap-2">
                    <Btn
                      variant="primary" size="sm" className="flex-1"
                      onClick={() => setAccepted(s => new Set([...s, i]))}
                    >
                      Accept
                    </Btn>
                    <Btn variant="secondary" size="sm" className="flex-1">
                      Counter
                    </Btn>
                    <Btn variant="ghost" size="sm">
                      <MessageSquare className="w-4 h-4" />
                    </Btn>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    Fixture confirmed!
                  </div>
                )}
              </Card>
            ))
          )}

          {showPropose && (
            <Card className="p-4 space-y-3">
              <p className="font-semibold text-gray-900 text-sm">New Proposal</p>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Date</label>
                  <input type="date" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" defaultValue="2026-03-30" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Time</label>
                  <input type="time" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" defaultValue="10:00" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Venue</label>
                  <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="e.g. Katy Sports Park, Court 3" />
                </div>
              </div>
              <div className="flex gap-2">
                <Btn variant="primary" size="sm" className="flex-1" onClick={() => setShowPropose(false)}>Send</Btn>
                <Btn variant="ghost" size="sm" onClick={() => setShowPropose(false)}>Cancel</Btn>
              </div>
            </Card>
          )}

          {!showPropose && f.proposals.length === 0 && null}
          {!showPropose && f.proposals.length > 0 && (
            <Btn variant="secondary" size="full" onClick={() => setShowPropose(true)}>
              Send Counter-Proposal
            </Btn>
          )}
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <Header title="Fixture Coordination" />
      <div className="px-5 py-4 space-y-4">
        <div className="bg-amber-50 rounded-xl p-3 flex items-start gap-2 text-sm text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{fixtures.filter(f => f.status !== 'confirmed').length} fixtures need coordination before deadline.</span>
        </div>

        {fixtures.map(f => {
          const cfg = statusConfig[f.status]
          return (
            <Card key={f.id} className="p-4" onClick={() => setSelected(f.id)}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">Round {f.round} · Line {f.line}</span>
                  <p className="font-semibold text-gray-900 mt-0.5">{f.matchup}</p>
                </div>
                <Badge status={cfg.color}>{cfg.label}</Badge>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Deadline: {f.deadline}</span>
                {f.proposals.length > 0 && (
                  <span className="ml-auto flex items-center gap-1 text-amber-600">
                    <MessageSquare className="w-3 h-3" />
                    {f.proposals.length} proposal
                  </span>
                )}
              </div>
              <div className="mt-3 flex justify-end">
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </Card>
          )
        })}
      </div>
    </AppShell>
  )
}
