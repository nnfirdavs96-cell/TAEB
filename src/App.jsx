import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Topbar from './components/Topbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import AstraPage from './pages/AstraPage.jsx'
import DeskinPage from './pages/DeskinPage.jsx'
import MuxPage from './pages/MuxPage.jsx'
import ScramblerPage from './pages/ScramblerPage.jsx'
import ModulatorWKPage from './pages/ModulatorWKPage.jsx'
import ModulatorDVBPage from './pages/ModulatorDVBPage.jsx'
import EpgPage from './pages/EpgPage.jsx'
import LogPage from './pages/LogPage.jsx'
import { useSimulation } from './store/useSimulation.js'

export default function App() {
  const startTicker = useSimulation((s) => s.startTicker)
  const stopTicker = useSimulation((s) => s.stopTicker)
  const location = useLocation()

  useEffect(() => {
    startTicker()
    return () => stopTicker()
  }, [startTicker, stopTicker])

  const isAstra = location.pathname === '/astra'

  return (
    <div className="app-shell" data-route={location.pathname}>
      <Topbar />
      <div className="app-body">
        <Sidebar />
        <main className={`app-main ${isAstra ? 'app-main--dark' : ''}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/astra" element={<AstraPage />} />
            <Route path="/deskin" element={<DeskinPage />} />
            <Route path="/mux" element={<MuxPage />} />
            <Route path="/scrambler" element={<ScramblerPage />} />
            <Route path="/modulator-wk" element={<ModulatorWKPage />} />
            <Route path="/modulator-dvb" element={<ModulatorDVBPage />} />
            <Route path="/epg" element={<EpgPage />} />
            <Route path="/log" element={<LogPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
