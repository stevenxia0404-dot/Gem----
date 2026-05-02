import { useEffect, useState } from 'react'
import Home from './Home'
import Briefing from './Briefing'
import MissionHall from './MissionHall'
import Workspace from './Workspace'
import Result from './Result'

type Page = 'home' | 'briefing' | 'missionHall' | 'workspace' | 'result'

function App() {
  const [page, setPage] = useState<Page>('home')
  const [countdown, setCountdown] = useState<number | null>(null)
  const [cocktailId, setCocktailId] = useState<string>('')

  useEffect(() => {
    if (page !== 'briefing' || countdown === null) return

    if (countdown <= 0) {
      setPage('missionHall')
      setCountdown(null)
      return
    }

    const timer = window.setTimeout(() => {
      setCountdown((current) => (current === null ? null : current - 1))
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [page, countdown])

  if (page === 'briefing') {
    return (
      <Briefing
        countdown={countdown}
        onConfirm={() => setCountdown(3)}
        onBackToHome={() => {
          setCountdown(null)
          setPage('home')
        }}
      />
    )
  }

  if (page === 'missionHall') {
    return (
      <MissionHall
        onSelectMission={(nextCocktailId) => {
          setCocktailId(nextCocktailId)
          setPage('workspace')
        }}
        onFinishMission={() => setPage('result')}
      />
    )
  }

  if (page === 'workspace') {
    return <Workspace cocktailId={cocktailId} onBack={() => setPage('missionHall')} />
  }

  if (page === 'result') {
    return <Result />
  }

  return <Home onLogin={() => setPage('briefing')} />
}

export default App
