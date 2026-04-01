import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../../store/appStore'
import clsx from 'clsx'
import {
  Home, Users, Calendar, Trophy, Settings,
  ClipboardList, Zap, BarChart2, CheckSquare,
} from 'lucide-react'

// ─── Role-based nav config ────────────────────────────────────────────────────

const navConfig = {
  player: [
    { label: 'Home',     icon: Home,          path: '/player'              },
    { label: 'Team',     icon: Users,         path: '/player/team'         },
    { label: 'Schedule', icon: Calendar,      path: '/player/schedule'     },
    { label: 'Standings',icon: Trophy,        path: '/standings'           },
  ],
  captain: [
    { label: 'Home',     icon: Home,          path: '/captain'             },
    { label: 'Lineup',   icon: ClipboardList, path: '/captain/lineup'      },
    { label: 'Fixtures', icon: Calendar,      path: '/captain/fixtures'    },
    { label: 'Score',    icon: Zap,           path: '/captain/score'       },
    { label: 'Standings',icon: Trophy,        path: '/standings'           },
  ],
  organizer: [
    { label: 'Home',     icon: Home,          path: '/organizer'           },
    { label: 'Teams',    icon: Users,         path: '/organizer/teams'     },
    { label: 'Schedule', icon: Calendar,      path: '/organizer/schedule'  },
    { label: 'Standings',icon: BarChart2,     path: '/standings'           },
    { label: 'Settings', icon: Settings,      path: '/organizer/settings'  },
  ],
}

// ─── Top Header ───────────────────────────────────────────────────────────────

export function Header({ title, back, right }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
      <div className="flex items-center gap-3 flex-1">
        {back && (
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-600"
          >
            ←
          </button>
        )}
        <h1 className="font-bold text-gray-900 text-[17px] truncate">{title}</h1>
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  )
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────

export function BottomNav() {
  const { role } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const items = navConfig[role] ?? navConfig.player

  return (
    <nav className="safe-bottom border-t border-gray-100 bg-white shadow-sheet">
      <div className="flex">
        {items.map(({ label, icon: Icon, path }) => {
          const active = location.pathname === path ||
            (path !== '/player' && path !== '/captain' && path !== '/organizer' && location.pathname.startsWith(path))
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={clsx(
                'flex-1 flex flex-col items-center justify-center py-2.5 gap-1 transition-colors',
                active ? 'text-court-700' : 'text-gray-400'
              )}
            >
              <Icon className={clsx('w-5 h-5', active && 'stroke-[2.5]')} />
              <span className={clsx('text-[10px] font-medium', active && 'font-semibold')}>{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

// ─── App Shell Wrapper ────────────────────────────────────────────────────────

export function AppShell({ children, showNav = true }) {
  return (
    <div className="screen-container relative">
      <div className={clsx('flex-1 overflow-y-auto', showNav && 'pb-20')}>
        {children}
      </div>
      {showNav && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
          <BottomNav />
        </div>
      )}
    </div>
  )
}

// ─── Role Switcher (Design Tool) ──────────────────────────────────────────────

const roleColors = {
  player:    'bg-blue-600',
  captain:   'bg-violet-600',
  organizer: 'bg-amber-500',
}

export function RoleSwitcher() {
  const { role, setRole } = useApp()
  const navigate = useNavigate()

  const handleSwitch = (r) => {
    setRole(r)
    navigate(r === 'player' ? '/player' : r === 'captain' ? '/captain' : '/organizer')
  }

  return (
    <div className="fixed top-3 right-3 z-[100] flex flex-col items-end gap-1.5">
      <div className={clsx('px-2.5 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider shadow-lg', roleColors[role])}>
        {role}
      </div>
      <div className="flex gap-1">
        {['player', 'captain', 'organizer'].map(r => (
          <button
            key={r}
            onClick={() => handleSwitch(r)}
            className={clsx(
              'w-6 h-6 rounded-full text-[9px] font-bold uppercase shadow transition-all',
              r === role
                ? clsx('text-white scale-110 shadow-md', roleColors[r])
                : 'bg-white text-gray-400 border border-gray-200'
            )}
          >
            {r[0].toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}
