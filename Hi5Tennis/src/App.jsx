import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './store/appStore'
import { RoleSwitcher } from './components/layout/AppShell'

// Onboarding
import Welcome  from './screens/onboarding/Welcome'
import Register from './screens/onboarding/Register'

// Player
import PlayerHome     from './screens/player/Home'
import MyTeam         from './screens/player/MyTeam'
import Schedule       from './screens/player/Schedule'
import Availability   from './screens/player/Availability'

// Captain
import CaptainHome          from './screens/captain/Home'
import LineupBuilder        from './screens/captain/LineupBuilder'
import FixtureCoordination  from './screens/captain/FixtureCoordination'
import ScoreEntry           from './screens/captain/ScoreEntry'
import LiveBroadcast        from './screens/captain/LiveBroadcast'

// Organizer
import OrganizerHome          from './screens/organizer/Home'
import LeagueDraft            from './screens/organizer/LeagueDraft'
import TeamsSetup             from './screens/organizer/TeamsSetup'
import VerificationChecklist  from './screens/organizer/VerificationChecklist'
import Activation             from './screens/organizer/Activation'

// Shared
import Standings    from './screens/shared/Standings'
import MatchDetail  from './screens/shared/MatchDetail'

export default function App() {
  return (
    <AppProvider>
      {/* Design-mode role switcher — top-right corner */}
      <RoleSwitcher />

      <Routes>
        {/* Default → Welcome */}
        <Route index element={<Navigate to="/welcome" replace />} />

        {/* Onboarding */}
        <Route path="/welcome"              element={<Welcome />} />
        <Route path="/register"             element={<Register />} />
        <Route path="/login"                element={<Register />} />
        <Route path="/onboarding/join"      element={<Register />} />
        <Route path="/onboarding/captain"   element={<Register />} />
        <Route path="/onboarding/organizer" element={<Register />} />

        {/* Player flows */}
        <Route path="/player"              element={<PlayerHome />} />
        <Route path="/player/team"         element={<MyTeam />} />
        <Route path="/player/schedule"     element={<Schedule />} />
        <Route path="/player/availability" element={<Availability />} />

        {/* Captain flows */}
        <Route path="/captain"          element={<CaptainHome />} />
        <Route path="/captain/lineup"   element={<LineupBuilder />} />
        <Route path="/captain/fixtures" element={<FixtureCoordination />} />
        <Route path="/captain/score"    element={<ScoreEntry />} />
        <Route path="/captain/live"     element={<LiveBroadcast />} />

        {/* Organizer flows */}
        <Route path="/organizer"          element={<OrganizerHome />} />
        <Route path="/organizer/draft"    element={<LeagueDraft />} />
        <Route path="/organizer/teams"    element={<TeamsSetup />} />
        <Route path="/organizer/verify"   element={<VerificationChecklist />} />
        <Route path="/organizer/activate" element={<Activation />} />
        <Route path="/organizer/schedule" element={<Schedule />} />
        <Route path="/organizer/settings" element={<OrganizerHome />} />

        {/* Shared */}
        <Route path="/standings" element={<Standings />} />
        <Route path="/match/:id" element={<MatchDetail />} />
      </Routes>
    </AppProvider>
  )
}
