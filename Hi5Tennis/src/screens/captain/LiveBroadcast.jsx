import { useState } from 'react'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn } from '../../components/ui'
import { Zap, Eye, EyeOff, Send, Radio } from 'lucide-react'
import clsx from 'clsx'

const lines = [
  { id: 'S1', label: 'Singles 1', player: 'Alex Chen',  score: '6-4, 3-2*', status: 'in_progress' },
  { id: 'S2', label: 'Singles 2', player: 'Tom Baker',  score: '5-3',        status: 'in_progress' },
  { id: 'S3', label: 'Singles 3', player: 'Mark Davis', score: '6-2, 6-1',   status: 'won'         },
  { id: 'S4', label: 'Singles 4', player: 'Ryan Lee',   score: '2-6, 3-4',   status: 'in_progress' },
]

const statusColors = {
  in_progress: 'text-amber-600 bg-amber-50',
  won:         'text-emerald-600 bg-emerald-50',
  lost:        'text-red-600 bg-red-50',
}

export default function LiveBroadcast() {
  const [updates, setUpdates] = useState(
    Object.fromEntries(lines.map(l => [l.id, l.score]))
  )
  const [sent, setSent] = useState(new Set())
  const [note, setNote] = useState('')

  const sendUpdate = (id) => {
    setSent(s => new Set([...s, id]))
    setTimeout(() => setSent(s => { const n = new Set(s); n.delete(id); return n }), 2000)
  }

  return (
    <AppShell showNav={false}>
      <Header
        title="Live Broadcast"
        right={
          <div className="flex items-center gap-1.5 text-red-500 text-sm font-semibold">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
            LIVE
          </div>
        }
      />

      {/* Privacy notice */}
      <div className="bg-navy text-white px-5 py-3 flex items-center gap-2">
        <Eye className="w-4 h-4 text-ball shrink-0" />
        <p className="text-xs text-blue-200">
          Updates visible to <strong className="text-white">Katy A members only</strong>. Not league-wide.
        </p>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* Match info */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Radio className="w-4 h-4 text-red-500" />
            <p className="font-semibold text-gray-900 text-sm">Round 3: Katy A vs Sugar Land B</p>
          </div>
          <p className="text-xs text-gray-500">Mar 29 · Katy Sports Park · Started 10:05 AM</p>
        </div>

        {/* Line updates */}
        {lines.map(line => (
          <Card key={line.id} className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">{line.label}</span>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{line.player}</p>
              </div>
              <span className={clsx('text-xs font-semibold px-2 py-1 rounded-full capitalize', statusColors[line.status])}>
                {line.status.replace('_', ' ')}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="text"
                value={updates[line.id]}
                onChange={e => setUpdates(u => ({ ...u, [line.id]: e.target.value }))}
                placeholder="e.g. 6-4, 3-2*"
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono font-bold focus:ring-2 focus:ring-court-500 focus:outline-none"
              />
              <Btn
                variant={sent.has(line.id) ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => sendUpdate(line.id)}
              >
                {sent.has(line.id) ? '✓ Sent' : <><Send className="w-3.5 h-3.5" /> Send</>}
              </Btn>
            </div>
          </Card>
        ))}

        {/* Broadcast note */}
        <Card className="p-4 space-y-2">
          <p className="font-semibold text-gray-900 text-sm">Team Broadcast Message</p>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="e.g. 'Great start! Alex is up a break in set 2. Let's go Katy A! 🎾'"
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm resize-none h-20 focus:ring-2 focus:ring-court-500 focus:outline-none"
          />
          <Btn variant="accent" size="full" disabled={!note.trim()}>
            <Zap className="w-4 h-4" />
            Broadcast to Team
          </Btn>
        </Card>

        {/* Visibility info */}
        <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-3 text-xs text-gray-500">
          <EyeOff className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Organizer sees league-level summaries only — not these live team updates.</span>
        </div>
      </div>
    </AppShell>
  )
}
