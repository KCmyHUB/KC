import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Input, Select, Btn, Card, StepIndicator } from '../../components/ui'

const steps = ['League Info', 'Competition', 'Teams', 'Review']

export default function LeagueDraft() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: 'Houston Suburban Tennis League',
    city: 'Houston, TX',
    season: 'Spring 2026',
    format: 'round_robin',
    sets: '2',
    scoring: 'standard',
    lineups: '6',
  })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <AppShell showNav={false}>
      <Header title="League Draft Setup" back />
      <div className="px-5 py-5 space-y-6">
        <StepIndicator current={step} total={steps.length} />
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-500">{steps[step]}</p>
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <Input label="League Name" value={form.name} onChange={set('name')} placeholder="e.g. Houston Suburban Tennis League" />
            <Input label="City / Area" value={form.city} onChange={set('city')} placeholder="e.g. Houston, TX" />
            <Select
              label="Season"
              value={form.season}
              onChange={set('season')}
              options={[
                { value: 'Spring 2026', label: 'Spring 2026' },
                { value: 'Summer 2026', label: 'Summer 2026' },
                { value: 'Fall 2026',   label: 'Fall 2026'   },
              ]}
            />
            <div className="bg-court-50 rounded-xl p-3 text-sm text-court-800 space-y-1">
              <p className="font-semibold">Provisional Organizer</p>
              <p className="text-court-700 text-xs">Save your draft to get started. You'll verify and activate after building your league.</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <Select
              label="Competition Format"
              value={form.format}
              onChange={set('format')}
              options={[
                { value: 'round_robin', label: 'Round Robin' },
                { value: 'single_elim', label: 'Single Elimination' },
                { value: 'group_ko',    label: 'Group Stage + Knockout' },
              ]}
            />
            <Select
              label="Sets per Match"
              value={form.sets}
              onChange={set('sets')}
              options={[
                { value: '2', label: 'Best of 2 sets + Match Tiebreak' },
                { value: '3', label: 'Best of 3 sets' },
              ]}
            />
            <Select
              label="Scoring System"
              value={form.scoring}
              onChange={set('scoring')}
              options={[
                { value: 'standard',   label: 'Standard (6-game sets)' },
                { value: 'pro_set',    label: 'Pro Set (first to 8)' },
                { value: 'fast4',      label: 'Fast4' },
              ]}
            />
            <Select
              label="Lines per Team Match"
              value={form.lineups}
              onChange={set('lineups')}
              options={[
                { value: '4', label: '4 Lines (4 Singles)' },
                { value: '6', label: '6 Lines (4 Singles + 2 Doubles)' },
                { value: '8', label: '8 Lines (4S + 4D)' },
              ]}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Create your teams and assign Captains. They'll receive an invite to accept.</p>
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="p-4 space-y-3">
                <p className="font-semibold text-gray-700 text-sm">Team {i}</p>
                <Input placeholder="Team name, e.g. Katy A" defaultValue={['Katy A', 'Sugar Land B', 'Pearland C', 'Cypress D'][i - 1]} />
                <Input placeholder="Captain phone or email" defaultValue={['alex@example.com','maria@example.com','',''][i-1]} />
              </Card>
            ))}
            <Btn variant="secondary" size="sm">+ Add another team</Btn>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Card className="p-4 space-y-3">
              <p className="font-bold text-gray-900">Draft Summary</p>
              {[
                ['League', form.name],
                ['City', form.city],
                ['Season', form.season],
                ['Format', form.format.replace('_', ' ')],
                ['Lines/Match', form.lineups],
                ['Teams', '4'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-medium text-gray-900 capitalize">{v}</span>
                </div>
              ))}
            </Card>
            <div className="bg-amber-50 rounded-xl p-3 text-sm text-amber-800">
              Your league will be saved as a <strong>Draft</strong>. Complete verification to publish and invite players.
            </div>
          </div>
        )}

        <div className="flex gap-3">
          {step > 0 && (
            <Btn variant="ghost" size="md" onClick={() => setStep(s => s - 1)}>Back</Btn>
          )}
          <Btn
            variant="primary" size="full"
            onClick={() => step < steps.length - 1 ? setStep(s => s + 1) : navigate('/organizer/verify')}
          >
            {step < steps.length - 1 ? 'Continue' : 'Save Draft'}
          </Btn>
        </div>
      </div>
    </AppShell>
  )
}
