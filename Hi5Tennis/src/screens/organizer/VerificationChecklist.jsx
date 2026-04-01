import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Card, Badge, Btn, ProgressBar } from '../../components/ui'
import { CheckCircle, Circle, Lock, Zap } from 'lucide-react'
import clsx from 'clsx'

const thresholds = [
  { min: 0,  max: 39, label: 'Early Draft',    color: 'bg-gray-400'  },
  { min: 40, max: 69, label: 'Structured Draft',color: 'bg-amber-500' },
  { min: 70, max: 79, label: 'Nearly Ready',    color: 'bg-blue-500'  },
  { min: 80, max: 100,label: 'Eligible',        color: 'bg-court-600' },
]

export default function VerificationChecklist() {
  const navigate = useNavigate()
  const { mock } = useApp()
  const { verificationSteps } = mock

  const score     = verificationSteps.filter(s => s.done).reduce((a, s) => a + s.points, 0)
  const maxScore  = verificationSteps.reduce((a, s) => a + s.points, 0)
  const threshold = thresholds.find(t => score >= t.min && score <= t.max) ?? thresholds[0]
  const eligible  = score >= 80

  return (
    <AppShell showNav={false}>
      <Header title="Verification Checklist" back />

      {/* Score Card */}
      <div className={clsx('px-5 pt-5 pb-4', eligible ? 'bg-court-800' : 'bg-navy')}>
        <div className="text-white mb-3">
          <div className="flex items-center justify-between mb-1">
            <p className="font-bold text-lg">Trust Score</p>
            <Badge status={eligible ? 'confirmed' : 'pending'}>
              {threshold.label}
            </Badge>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-extrabold text-ball">{score}</span>
            <span className="text-blue-300 mb-2 text-lg">/ {maxScore}</span>
          </div>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
          <div
            className={clsx('h-full rounded-full transition-all duration-700', threshold.color)}
            style={{ width: `${(score / maxScore) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-blue-300 mt-1.5">
          <span>0</span>
          <span className="text-white font-semibold">80 = Activation eligible</span>
          <span>100</span>
        </div>
      </div>

      <div className="px-5 py-4 space-y-3">
        {verificationSteps.map((step, i) => (
          <Card key={i} className={clsx('p-4', !step.done && 'bg-gray-50/50')}>
            <div className="flex items-center gap-3">
              {step.done
                ? <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                : <Circle className="w-5 h-5 text-gray-300 shrink-0" />
              }
              <div className="flex-1">
                <p className={clsx('font-medium text-sm', step.done ? 'text-gray-900' : 'text-gray-500')}>{step.label}</p>
              </div>
              <span className={clsx('text-sm font-bold', step.done ? 'text-court-700' : 'text-gray-400')}>
                +{step.points}
              </span>
            </div>
          </Card>
        ))}

        <div className="pt-2 space-y-3">
          {eligible ? (
            <>
              <div className="bg-court-50 border border-court-200 rounded-xl p-4 text-center space-y-1">
                <Zap className="w-6 h-6 text-court-600 mx-auto" />
                <p className="font-bold text-court-800">Ready for Activation!</p>
                <p className="text-sm text-court-600">You've reached 80+ points. Subscribe to activate your league.</p>
              </div>
              <Btn variant="accent" size="full" onClick={() => navigate('/organizer/activate')}>
                Activate League →
              </Btn>
            </>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-600" />
                <p className="font-semibold text-amber-800 text-sm">
                  {80 - score} more points needed for activation
                </p>
              </div>
              <p className="text-xs text-amber-700">
                Complete the remaining steps above to reach Eligible status.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
