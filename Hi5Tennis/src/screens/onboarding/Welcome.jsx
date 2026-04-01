import { useNavigate } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import { Btn } from '../../components/ui'
import { Users, Layers, PlayCircle } from 'lucide-react'

export default function Welcome() {
  const navigate = useNavigate()
  const { setRole } = useApp()

  const paths = [
    {
      icon: PlayCircle,
      title: 'Join a team',
      desc: 'Accept an invite and play in your local league',
      action: () => { setRole('player'); navigate('/onboarding/join') },
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Users,
      title: 'Manage my team',
      desc: "I'm a Captain — manage roster, lineup & scores",
      action: () => { setRole('captain'); navigate('/onboarding/captain') },
      color: 'bg-violet-50 text-violet-600',
    },
    {
      icon: Layers,
      title: 'Start a local league',
      desc: 'Organize matches, teams & standings for your community',
      action: () => { setRole('organizer'); navigate('/onboarding/organizer') },
      color: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <div className="screen-container bg-white">
      {/* Hero */}
      <div className="relative bg-court-800 text-white px-6 pt-16 pb-10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {/* Court lines decoration */}
          <div className="absolute top-0 left-0 right-0 h-px bg-white" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />
          <div className="absolute inset-0 border-4 border-white m-6 rounded-none" />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
        </div>
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-ball/20 rounded-full px-3 py-1 mb-4">
            <span className="w-2 h-2 bg-ball rounded-full" />
            <span className="text-ball text-xs font-bold uppercase tracking-wider">Hi5Tennis v5.0</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight mb-2">
            Your Local League,<br />
            <span className="text-ball">All in One Place</span>
          </h1>
          <p className="text-court-200 text-sm leading-relaxed">
            Organize, schedule, and play — invite-first, community-built.
          </p>
        </div>
      </div>

      {/* Path Selection */}
      <div className="px-5 py-6 flex flex-col gap-4 flex-1">
        <p className="text-sm font-medium text-gray-500 text-center">What would you like to do?</p>

        {paths.map(({ icon: Icon, title, desc, action, color }) => (
          <button
            key={title}
            onClick={action}
            className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 bg-white shadow-card hover:shadow-md active:scale-[0.98] transition-all text-left"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-[15px]">{title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{desc}</p>
            </div>
            <span className="ml-auto text-gray-300 text-lg">›</span>
          </button>
        ))}

        <button
          onClick={() => navigate('/login')}
          className="text-center text-sm text-gray-500 mt-2"
        >
          Already have an account? <span className="text-court-700 font-semibold">Sign in</span>
        </button>
      </div>
    </div>
  )
}
