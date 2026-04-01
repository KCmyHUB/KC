import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Btn, Badge } from '../../components/ui'
import { Check, Zap, Shield, Star } from 'lucide-react'

const plans = [
  {
    id: 'monthly',
    label: 'Monthly',
    price: '$19',
    period: '/mo',
    desc: 'Flexible. Cancel anytime.',
    features: ['Unlimited teams & players', 'Fixture coordination', 'Live score broadcast', 'Standings & history'],
  },
  {
    id: 'season',
    label: 'Season',
    price: '$49',
    period: '/season',
    desc: 'Best value for a full season.',
    popular: true,
    features: ['Everything in Monthly', 'Export & reports', 'Priority support', 'Custom league branding'],
  },
]

export default function Activation() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('season')
  const [activated, setActivated] = useState(false)

  if (activated) {
    return (
      <AppShell showNav={false}>
        <div className="flex flex-col items-center justify-center flex-1 min-h-screen px-8 text-center gap-5">
          <div className="w-20 h-20 bg-ball rounded-full flex items-center justify-center">
            <Zap className="w-10 h-10 text-gray-900" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">League Activated!</h2>
            <p className="text-gray-500 text-sm mt-2">
              Houston Suburban Tennis League is now live. Captains will be notified.
            </p>
          </div>
          <Badge status="verified" className="text-sm px-4 py-1.5">Verified Organizer</Badge>
          <Btn variant="primary" size="full" onClick={() => navigate('/organizer')}>
            Go to Dashboard
          </Btn>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell showNav={false}>
      <Header title="Activate Your League" back />

      <div className="px-5 py-5 space-y-5">
        <div className="text-center space-y-1">
          <p className="text-gray-500 text-sm">Your trust score is <strong className="text-court-700">85/100</strong> — you're eligible!</p>
        </div>

        {plans.map(plan => (
          <Card
            key={plan.id}
            className={`p-5 cursor-pointer transition-all ${selected === plan.id ? 'border-2 border-court-600 bg-court-50/50' : ''}`}
            onClick={() => setSelected(plan.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-gray-900">{plan.label}</p>
                  {plan.popular && <Badge status="active">Most Popular</Badge>}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{plan.desc}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-xs text-gray-500">{plan.period}</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {plan.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-court-600 shrink-0" />
                  {f}
                </div>
              ))}
            </div>
            {selected === plan.id && (
              <div className="mt-3 flex justify-end">
                <div className="w-6 h-6 bg-court-700 rounded-full flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            )}
          </Card>
        ))}

        <div className="space-y-3">
          <Card className="p-4 space-y-2">
            <p className="font-semibold text-gray-900 text-sm">Payment</p>
            <input
              type="text"
              placeholder="Card number"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
            />
            <div className="flex gap-2">
              <input type="text" placeholder="MM/YY" className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm" />
              <input type="text" placeholder="CVV"   className="w-20 border border-gray-200 rounded-xl px-3 py-2.5 text-sm" />
            </div>
          </Card>

          <Btn variant="accent" size="full" onClick={() => setActivated(true)}>
            <Zap className="w-4 h-4" />
            Activate — {plans.find(p => p.id === selected)?.price}{plans.find(p => p.id === selected)?.period}
          </Btn>

          <div className="flex items-center gap-2 justify-center text-xs text-gray-400">
            <Shield className="w-3.5 h-3.5" />
            Secure payment · Cancel anytime
          </div>
        </div>
      </div>
    </AppShell>
  )
}
