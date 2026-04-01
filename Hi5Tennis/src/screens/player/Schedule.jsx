import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, ToggleChip } from '../../components/ui'
import { MapPin, Clock, ChevronRight } from 'lucide-react'

const allFixtures = [
  { id: 'f1', line: 1, round: 3, matchup: 'Katy A vs Sugar Land B', status: 'confirmed', date: 'Mar 29', time: '10:00 AM', venue: 'Katy Sports Park', court: 'Court 3' },
  { id: 'f2', line: 2, round: 3, matchup: 'Katy A vs Sugar Land B', status: 'pending',   date: 'Mar 30', time: 'TBD',      venue: 'TBD',             court: '' },
  { id: 'f3', line: 1, round: 4, matchup: 'Katy A vs Pearland C',   status: 'awaiting',  date: 'Apr 5',  time: 'TBD',      venue: 'TBD',             court: '' },
  { id: 'f4', line: 2, round: 4, matchup: 'Katy A vs Pearland C',   status: 'awaiting',  date: 'Apr 5',  time: 'TBD',      venue: 'TBD',             court: '' },
  { id: 'f5', line: 1, round: 2, matchup: 'Katy A vs Cypress D',    status: 'confirmed', date: 'Mar 15', time: '9:00 AM',  venue: 'Katy Sports Park', court: 'Court 1', score: '6-3, 6-2' },
  { id: 'f6', line: 2, round: 2, matchup: 'Katy A vs Cypress D',    status: 'confirmed', date: 'Mar 15', time: '11:00 AM', venue: 'Katy Sports Park', court: 'Court 2', score: '6-4, 7-5' },
]

const statusLabel = { confirmed: 'Confirmed', pending: 'Pending', awaiting: 'Awaiting' }

export default function Schedule() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('upcoming')

  const upcoming = allFixtures.filter(f => !f.score)
  const past     = allFixtures.filter(f => f.score)
  const shown    = filter === 'upcoming' ? upcoming : past

  return (
    <AppShell>
      <Header title="My Schedule" />

      <div className="px-5 pt-4 pb-2 flex gap-2">
        <ToggleChip active={filter === 'upcoming'} onClick={() => setFilter('upcoming')}>Upcoming</ToggleChip>
        <ToggleChip active={filter === 'past'}     onClick={() => setFilter('past')}>Past</ToggleChip>
      </div>

      <div className="px-5 py-3 space-y-3">
        {shown.length === 0 && (
          <p className="text-center text-gray-400 py-8 text-sm">No {filter} fixtures</p>
        )}

        {shown.map(f => (
          <Card key={f.id} className="p-4" onClick={() => navigate(`/match/${f.id}`)}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Round {f.round} · Line {f.line}</span>
                <p className="font-semibold text-gray-900 mt-0.5">{f.matchup}</p>
              </div>
              <Badge status={f.status}>{statusLabel[f.status]}</Badge>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {f.date} · {f.time}
              </span>
              {f.venue !== 'TBD' && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {f.venue}{f.court ? `, ${f.court}` : ''}
                </span>
              )}
            </div>

            {f.score && (
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-500">Final Score</span>
                <span className="font-bold text-court-700 text-sm">{f.score}</span>
              </div>
            )}

            {f.status === 'pending' && !f.score && (
              <div className="mt-3 bg-amber-50 rounded-xl p-2 text-xs text-amber-700">
                Waiting for time & venue confirmation from both sides
              </div>
            )}
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
