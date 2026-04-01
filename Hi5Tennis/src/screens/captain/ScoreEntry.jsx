import { useState } from 'react'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn } from '../../components/ui'
import { CheckCircle, AlertTriangle, Send } from 'lucide-react'
import clsx from 'clsx'

const lines = [
  { id: 'S1', label: 'Singles 1', player: 'Alex Chen',       opponent: 'Jose Martinez' },
  { id: 'S2', label: 'Singles 2', player: 'Tom Baker',        opponent: 'Kevin Park'    },
  { id: 'S3', label: 'Singles 3', player: 'Mark Davis',       opponent: 'Sam Wilson'    },
  { id: 'S4', label: 'Singles 4', player: 'Ryan Lee',         opponent: 'Dan Chen'      },
  { id: 'D1', label: 'Doubles 1', player: 'Alex & Tom',       opponent: 'Jose & Kevin'  },
  { id: 'D2', label: 'Doubles 2', player: 'Mark & Ryan',      opponent: 'Sam & Dan'     },
]

const SET_SCORES = ['1','2','3','4','5','6','7']

function SetInput({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-10 h-10 border border-gray-200 rounded-lg text-center text-sm font-bold focus:ring-2 focus:ring-court-500"
    >
      {SET_SCORES.map(s => <option key={s} value={s}>{s}</option>)}
    </select>
  )
}

export default function ScoreEntry() {
  const [scores, setScores] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateScore = (lineId, set, team, val) => {
    setScores(prev => ({
      ...prev,
      [lineId]: {
        ...(prev[lineId] ?? { sets: [['6','3'],['6','4']] }),
        sets: (prev[lineId]?.sets ?? [['6','3'],['6','4']]).map((s, i) =>
          i === set ? (team === 0 ? [val, s[1]] : [s[0], val]) : s
        ),
      },
    }))
  }

  if (submitted) {
    return (
      <AppShell showNav={false}>
        <Header title="Score Entry" />
        <div className="flex flex-col items-center justify-center flex-1 px-5 py-16 gap-4">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-900 text-lg">Scores Submitted</p>
            <p className="text-sm text-gray-500 mt-1">Awaiting confirmation from Sugar Land B Captain.</p>
          </div>
          <Badge status="pending">Pending Confirmation</Badge>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell showNav={false}>
      <Header title="Score Entry" />
      <div className="bg-gray-50 px-5 py-3 border-b border-gray-100">
        <p className="font-semibold text-gray-900 text-sm">Round 3: Katy A vs Sugar Land B</p>
        <p className="text-xs text-gray-500 mt-0.5">Mar 29 · Katy Sports Park</p>
      </div>

      <div className="px-5 py-4 space-y-3 pb-24">
        {lines.map(line => {
          const lineScore = scores[line.id]?.sets ?? [['6','3'],['6','4']]
          return (
            <Card key={line.id} className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">{line.label}</p>
                  <p className="font-semibold text-gray-900 text-sm mt-0.5">{line.player}</p>
                  <p className="text-xs text-gray-400">vs {line.opponent}</p>
                </div>
                <Badge status="confirmed" dot>Won</Badge>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-gray-500 w-20">Team</span>
                  <span className="text-xs font-medium text-gray-400">Set 1</span>
                  <span className="text-xs font-medium text-gray-400 ml-3">Set 2</span>
                  <span className="text-xs font-medium text-gray-400 ml-3">Set 3</span>
                </div>
                {/* Katy A row */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-court-700 w-20 truncate">Katy A</span>
                  {lineScore.map((s, i) => (
                    <SetInput key={i} value={s[0]} onChange={v => updateScore(line.id, i, 0, v)} />
                  ))}
                </div>
                {/* Opponent row */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-500 w-20 truncate">Sugar Land B</span>
                  {lineScore.map((s, i) => (
                    <SetInput key={i} value={s[1]} onChange={v => updateScore(line.id, i, 1, v)} />
                  ))}
                </div>
              </div>
            </Card>
          )
        })}

        <div className="flex items-start gap-2 bg-blue-50 rounded-xl p-3 text-xs text-blue-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          Scores must be confirmed by the opposing Captain within 48 hours.
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-5 bg-white border-t border-gray-100">
        <Btn variant="primary" size="full" onClick={() => setSubmitted(true)}>
          <Send className="w-4 h-4" />
          Submit Scores for Confirmation
        </Btn>
      </div>
    </AppShell>
  )
}
