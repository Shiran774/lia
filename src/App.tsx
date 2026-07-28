import { AppProvider, useApp } from './store/AppContext'
import ProfileSelect from './components/ProfileSelect'
import Dashboard from './components/Dashboard'

function Screens() {
  const { state } = useApp()
  return state.activeKidId ? <Dashboard /> : <ProfileSelect />
}

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-b from-violet-100 via-fuchsia-50 to-amber-50">
        <Screens />
      </div>
    </AppProvider>
  )
}

export default App
