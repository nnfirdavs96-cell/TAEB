import { Link } from 'react-router-dom'
import { Play, Pause, Zap, RotateCcw, Satellite } from 'lucide-react'
import { useSimulation } from '../store/useSimulation.js'

function formatUptime(secs) {
  const h = String(Math.floor(secs / 3600)).padStart(2, '0')
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0')
  const s = String(secs % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}

export default function Topbar() {
  const running = useSimulation((s) => s.running)
  const totalChannels = useSimulation((s) => s.totalChannels)
  const totalBitrate = useSimulation((s) => s.totalBitrate)
  const health = useSimulation((s) => s.health)
  const uptime = useSimulation((s) => s.uptimeSeconds)
  const toggle = useSimulation((s) => s.toggleRunning)
  const fault = useSimulation((s) => s.injectFault)
  const reset = useSimulation((s) => s.reset)

  const healthClass = health >= 90 ? 'green' : health >= 60 ? 'amber' : 'red'

  return (
    <div className="topbar">
      <Link to="/" className="topbar__brand">
        <span className="topbar__brand-logo">
          <Satellite size={14} strokeWidth={2.4} />
        </span>
        BroadcastLab
        <span className="topbar__version">v1.0.0</span>
      </Link>

      <div className="topbar__center">
        <button className="topbar__btn topbar__btn--primary" onClick={toggle}>
          {running ? <Pause size={14} /> : <Play size={14} />}
          {running ? 'Пауза' : 'Запустить'}
        </button>
        <button className="topbar__btn topbar__btn--warn" onClick={fault}>
          <Zap size={14} /> Внести сбой
        </button>
        <button className="topbar__btn topbar__btn--ghost" onClick={reset}>
          <RotateCcw size={14} /> Сбросить
        </button>
      </div>

      <div className="topbar__metrics">
        <div className="topbar__metric">
          <div className="topbar__metric-label">Каналов</div>
          <div className="topbar__metric-value">{totalChannels}</div>
        </div>
        <div className="topbar__metric">
          <div className="topbar__metric-label">Битрейт</div>
          <div className="topbar__metric-value">{totalBitrate.toFixed(2)} Mbit/s</div>
        </div>
        <div className="topbar__metric">
          <div className="topbar__metric-label">Здоровье</div>
          <div className={`topbar__metric-value topbar__metric-value--${healthClass}`}>{health}%</div>
        </div>
        <div className="topbar__metric">
          <div className="topbar__metric-label">Uptime</div>
          <div className="topbar__metric-value">{formatUptime(uptime)}</div>
        </div>
      </div>
    </div>
  )
}
