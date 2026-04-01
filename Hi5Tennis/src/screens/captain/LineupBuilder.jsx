import { useState } from 'react'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn, Avatar, SectionHeader } from '../../components/ui'
import { ChevronDown, Check, AlertTriangle, Send } from 'lucide-react'
import clsx from 'clsx'

const eligiblePlayers = [
  { id: 'p1', name: 'Alex Chen',  initials: 'AC', available: true,  rank: 1, color: 0 },
  { id: 'p2', name: 'Tom Baker',  initials: 'TB', available: true,  rank: 2, color: 1 },
  { id: 'p3', name: 'Jin Park',   initials: 'JP', available: false, rank: 3, color: 2 },
  { id: 'p4', name: 'Mark Davis', initials: 'MD', available: true,  rank: 4, color: 3 },
  { id: 'p5', name: 'Ryan Lee',   initials: 'RL', available: true,  rank: 5, color: 4 },
  { id: 'p6', name: 'Chris Hall', initials: 'CH', available: null,  rank: 6, color: 1 },
]

const lines = [
  { id: 'S1', label: 'Singles 1', type: 'singles' },
  { id: 'S2', label: 'Singles 2', type: 'singles' },
  { id: 'S3', label: 'Singles 3', type: 'singles' },
  { id: 'S4', label: 'Singles 4', type: 'singles' },
  { id: 'D1', label: 'Doubles 1', type: 'doubles' },
  { id: 'D2', label: 'Doubles 2', type: 'doubles' },
]

export default function LineupBuilder() {
  const [assignments, setAssignments] = useState({
    S1: ['p1'], S2: ['p2'], S3: [], S4: ['p4'], D1: ['p1', 'p2'], D2: [],
  })
  const [published, setPublished] = useState(false)
  const [activeSlot, setActiveSlot] = useState(null)

  const assignPlayer = (lineId, playerId) => {
    const line = lines.find(l => l.id === lineId)
    setAssignments(prev => {
      const cur = prev[lineId] ?? []
      if (cur.includes(playerId)) return { ...prev, [lineId]: cur.filter(p => p !== playerId) }
      const max = line.type === 'doubles' ? 2 : 1
      if (cur.length >= max) return { ...prev, [lineId]: [...cur.slice(1), playerId] }
      return { ...prev, [lineId]: [...cur, playerId] }
    })
    setActiveSlot(null)
  }

  const getPlayerById = id => eligiblePlayers.find(p => p.id === id)
  const isValid = lines.every(l => (assignments[l.id]?.length ?? 0) === (l.type === 'doubles' ? 2 : 1))

  return (
    <AppShell>
      <Header
        title="Lineup Builder"
        right={
          <Badge status={isValid ? 'confirmed' : 'pending'}>
            {lines.filter(l => (assignments[l.id]?.length ?? 0) > 0).length}/{lines.length} filled
          </Badge>
        }
      />

      {published ? (
        <div className="flex flex-col items-center justify-center flex-1 px-5 py-16 gap-4">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
            <Check className="w-8 h-8 text-emerald-600" />
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-900 text-lg">Lineup Published!</p>
            <p className="text-sm text-gray-500 mt-1">Your team has been notified. Fixtures will be generated.</p>
          </div>
        </div>
      ) : (
        <>
          <div className="px-5 py-4 space-y-3">
            <div className="bg-court-50 rounded-xl p-3 text-sm text-court-800">
              Round 4 · vs Sugar Land B · Deadline: <strong>Mar 28</strong>
            </div>

            {/* Line assignments */}
            <SectionHeader title="Line Assignments" />
            {lines.map(line => {
              const assigned = (assignments[line.id] ?? []).map(getPlayerById).filter(Boolean)
              const full = assigned.length === (line.type === 'doubles' ? 2 : 1)
              const open = activeSlot === line.id

              return (
                <Card key={line.id} className="overflow-hidden">
                  <button
                    className="w-full p-4 flex items-center gap-3 text-left"
                    onClick={() => setActiveSlot(open ? null : line.id)}
                  >
                    <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0',
                      full ? 'bg-court-700 text-white' : 'bg-gray-100 text-gray-500')}>
                      {line.id}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{line.label}</p>
                      {assigned.length > 0
                        ? <p className="text-xs text-gray-500 mt-0.5">{assigned.map(p => p.name).join(' & ')}</p>
                        : <p className="text-xs text-amber-600 mt-0.5">Not assigned</p>
                      }
                    </div>
                    {full
                      ? <Check className="w-4 h-4 text-emerald-500" />
                      : <ChevronDown className={clsx('w-4 h-4 text-gray-400 transition-transform', open && 'rotate-180')} />
                    }
                  </button>

                  {open && (
                    <div className="border-t border-gray-100 px-4 py-3 space-y-2">
                      <p className="text-xs text-gray-400 font-medium">Select player{line.type === 'doubles' ? 's (2)' : ''}</p>
                      {eligiblePlayers.map(p => {
                        const sel = (assignments[line.id] ?? []).includes(p.id)
                        return (
                          <button
                            key={p.id}
                            onClick={() => assignPlayer(line.id, p.id)}
                            className={clsx(
                              'w-full flex items-center gap-3 p-2.5 rounded-xl transition-all',
                              sel ? 'bg-court-50 border border-court-200' : 'hover:bg-gray-50',
                              !p.available && p.available !== null && 'opacity-50'
                            )}
                          >
                            <Avatar initials={p.initials} size="sm" color={p.color} />
                            <div className="flex-1 text-left">
                              <span className="text-sm font-medium text-gray-900">{p.name}</span>
                              <span className="text-xs text-gray-400 ml-2">Rank #{p.rank}</span>
                            </div>
                            <Badge
                              status={p.available === true ? 'confirmed' : p.available === false ? 'live' : 'pending'}
                              dot
                            >
                              {p.available === true ? 'Available' : p.available === false ? 'Unavail.' : '?'}
                            </Badge>
                            {sel && <Check className="w-4 h-4 text-court-600 shrink-0" />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </Card>
              )
            })}

            {!isValid && (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                All lines must be filled before publishing.
              </div>
            )}

            <Btn
              variant="primary" size="full"
              disabled={!isValid}
              onClick={() => setPublished(true)}
            >
              <Send className="w-4 h-4" />
              Publish Lineup
            </Btn>
          </div>
        </>
      )}
    </AppShell>
  )
}
