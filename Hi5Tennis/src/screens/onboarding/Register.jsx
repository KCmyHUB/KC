import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Btn, Input, Divider, StepIndicator } from '../../components/ui'
import { Phone, Mail, Lock, User } from 'lucide-react'

const steps = ['Account', 'Verify', 'Profile']

export default function Register() {
  const navigate = useNavigate()
  const { role } = useApp()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', code: '' })

  const dest = role === 'captain' ? '/captain' : role === 'organizer' ? '/organizer/draft' : '/player'

  const handleNext = () => {
    if (step < steps.length - 1) setStep(s => s + 1)
    else navigate(dest)
  }

  return (
    <AppShell showNav={false}>
      <Header title="Create Account" back />

      <div className="px-5 py-6 flex flex-col gap-6">
        <StepIndicator current={step} total={steps.length} />
        <p className="text-center text-sm text-gray-500 font-medium">{steps[step]}</p>

        {step === 0 && (
          <div className="flex flex-col gap-4">
            <Input
              label="Full Name"
              placeholder="Alex Chen"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 713 555 0101"
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            />
            <Input
              label="Email"
              type="email"
              placeholder="alex@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            />
            <Input
              label="Password"
              type="password"
              placeholder="8+ characters"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            />
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-4 items-center text-center">
            <div className="w-16 h-16 bg-court-50 rounded-2xl flex items-center justify-center">
              <Phone className="w-8 h-8 text-court-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Verify your phone</p>
              <p className="text-sm text-gray-500 mt-1">
                We sent a 6-digit code to {form.phone || '+1 713 555 ****'}
              </p>
            </div>
            <Input
              className="text-center text-2xl font-bold tracking-[0.5em]"
              placeholder="000000"
              maxLength={6}
              value={form.code}
              onChange={e => setForm(f => ({ ...f, code: e.target.value }))}
            />
            <button className="text-sm text-court-600 font-medium">Resend code</button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-2 pb-2">
              <div className="w-20 h-20 rounded-full bg-court-600 flex items-center justify-center text-white text-2xl font-bold">
                {(form.name || 'AC').split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <button className="text-sm text-court-600 font-medium">Upload photo</button>
            </div>
            <Input
              label="Display Name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
              <p className="text-sm font-semibold text-gray-700">Your role</p>
              <p className="text-sm text-gray-500 capitalize">
                {role === 'organizer' ? 'Provisional Organizer — you\'ll verify & activate after setup' : role}
              </p>
            </div>
          </div>
        )}

        <Btn variant="primary" size="full" onClick={handleNext}>
          {step < steps.length - 1 ? 'Continue' : 'Get Started'}
        </Btn>

        {step === 0 && (
          <>
            <Divider label="or" />
            <Btn variant="secondary" size="full">Continue with Apple</Btn>
            <Btn variant="secondary" size="full">Continue with Google</Btn>
          </>
        )}
      </div>
    </AppShell>
  )
}
