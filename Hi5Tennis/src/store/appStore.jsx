import { createContext, useContext, useState } from 'react'

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const MOCK = {
  user: { id: 'u1', name: 'Alex Chen', phone: '+1 713 555 0101', avatar: 'AC' },

  league: {
    id: 'org1',
    name: 'Houston Suburban Tennis League',
    season: 'Spring 2026',
    city: 'Houston, TX',
    status: 'active',
    verificationScore: 85,
  },

  teams: [
    { id: 't1', name: 'Katy A',       captain: 'Alex Chen',   players: 8, status: 'active' },
    { id: 't2', name: 'Sugar Land B', captain: 'Maria Lopez', players: 7, status: 'active' },
    { id: 't3', name: 'Pearland C',   captain: 'James Wu',    players: 6, status: 'active' },
    { id: 't4', name: 'Cypress D',    captain: 'Sara Kim',    players: 7, status: 'active' },
  ],

  standings: [
    { rank: 1, team: 'Katy A',       w: 5, l: 1, pts: 15 },
    { rank: 2, team: 'Sugar Land B', w: 4, l: 2, pts: 12 },
    { rank: 3, team: 'Pearland C',   w: 3, l: 3, pts: 9  },
    { rank: 4, team: 'Cypress D',    w: 1, l: 5, pts: 3  },
  ],

  upcomingFixtures: [
    {
      id: 'f1', line: 1, matchup: 'Katy A vs Sugar Land B',
      status: 'confirmed', date: 'Mar 29', time: '10:00 AM',
      venue: 'Katy Sports Park', court: 'Court 3',
    },
    {
      id: 'f2', line: 2, matchup: 'Katy A vs Sugar Land B',
      status: 'pending', date: 'Mar 30', time: 'TBD',
      venue: 'TBD', court: '',
    },
    {
      id: 'f3', line: 1, matchup: 'Pearland C vs Cypress D',
      status: 'awaiting', date: 'Apr 1', time: 'TBD',
      venue: 'TBD', court: '',
    },
  ],

  liveUpdates: [
    { id: 'lu1', player: 'Alex Chen', line: 1, score: '6-4, 3-2*', status: 'in_progress', updatedAt: '2 min ago' },
  ],

  lineup: [
    { line: 1, player: 'Alex Chen',   available: true,  assigned: true  },
    { line: 2, player: 'Tom Baker',   available: true,  assigned: true  },
    { line: 3, player: 'Jin Park',    available: false, assigned: false },
    { line: 4, player: 'Mark Davis',  available: true,  assigned: true  },
    { line: 'D1', player: 'Alex + Tom',  available: true,  assigned: true, doubles: true },
    { line: 'D2', player: 'Jin + Mark',  available: false, assigned: false, doubles: true },
  ],

  verificationSteps: [
    { label: 'Phone verified',              points: 20, done: true  },
    { label: 'Email verified',              points: 10, done: true  },
    { label: 'League profile complete',     points: 10, done: true  },
    { label: 'Competition rules saved',     points: 10, done: true  },
    { label: '2 teams created',             points: 5,  done: true  },
    { label: '2 Captains accepted invite',  points: 15, done: true  },
    { label: '5 members joined',            points: 10, done: false },
    { label: 'First round schedule created',points: 10, done: false },
    { label: '1 match fully confirmed',     points: 10, done: false },
  ],
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [role, setRole]           = useState('player')   // player | captain | organizer
  const [activeScreen, setScreen] = useState(null)

  return (
    <AppContext.Provider value={{ role, setRole, activeScreen, setScreen, mock: MOCK }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
