import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell, Header } from '../../components/layout/AppShell'
import { Btn, Card } from '../../components/ui'
import clsx from 'clsx'

const slots = [
  { date: 'Mon Mar 30', slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Tue Mar 31', slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Wed Apr 1',  slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Thu Apr 2',  slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Fri Apr 3',  slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Sat Apr 4',  slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
  { date: 'Sun Apr 5',  slots: ['Morning (8–12)', 'Afternoon (12–5)', 'Evening (5–9)'] },
]

export default function Availability() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(new Set(['Mon Mar 30-Morning (8–12)', 'Mon Mar 30-Evening (5–9)', 'Sat Apr 4-Morning (8–12)', 'Sat Apr 4-Afternoon (12–5)']))
  const [saved, setSaved] = useState(false)

  const toggle = (key) => {
    setSelected(prev => {
      const n = new Set(prev)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => navigate(-1), 1200)
  }

  return (
    <AppShell showNav={false}>
      <Header title="My Availability" back />
      <div className="bg-amber-50 px-5 py-3 border-b border-amber-100">
        <p className="text-sm text-amber-800">
          Round 4 deadline: <strong>Fri Apr 3 at 5 PM</strong> · Let your Captain know when you can play.
        </p>
      </div>

      <div className="px-5 py-4 space-y-4 pb-24">
        {slots.map(({ date, slots: s }) => (
          <div key={date}>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{date}</p>
            <div className="flex gap-2 flex-wrap">
              {s.map(slot => {
                const key = `${date}-${slot}`
                const on  = selected.has(key)
                return (
                  <button
                    key={key}
                    onClick={() => toggle(key)}
                    className={clsx(
                      'px-3 py-2 rounded-xl text-sm font-medium border transition-all',
                      on
                        ? 'bg-court-700 text-white border-court-700 shadow-sm'
                        : 'bg-white text-gray-500 border-gray-200'
                    )}
                  >
                    {slot.split(' ')[0]}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-5 bg-white border-t border-gray-100">
        {saved
          ? <div className="py-3 text-center text-court-700 font-semibold">Availability saved!</div>
          : <Btn variant="primary" size="full" onClick={handleSave}>
              Save Availability ({selected.size} slots)
            </Btn>
        }
      </div>
    </AppShell>
  )
}
