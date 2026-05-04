import { useNavigate } from 'react-router-dom'
import { ArrowRight, Activity, Layers, Lock, Antenna, Zap } from 'lucide-react'
import TopologyView from '../components/TopologyView.jsx'
import HealthDonut from '../components/HealthDonut.jsx'
import Sparkline from '../components/Sparkline.jsx'
import { useSimulation } from '../store/useSimulation.js'

const SCENARIOS = [
  { key: 'astra', label: 'Падение ASTRA', icon: Activity },
  { key: 'mux', label: 'Переполнение мукса', icon: Layers },
  { key: 'scrambler', label: 'Потеря ECMG', icon: Lock },
  { key: 'dvbS2', label: 'RF-выход OFF', icon: Antenna },
]

export default function Home() {
  const navigate = useNavigate()
  const health = useSimulation((s) => s.health)
  const totalBitrate = useSimulation((s) => s.totalBitrate)
  const blocks = useSimulation((s) => s.blocks)
  const log = useSimulation((s) => s.log)
  const history = useSimulation((s) => s.bitrateHistory)
  const injectFaultOn = useSimulation((s) => s.injectFaultOn)

  const errorCount = Object.values(blocks).filter((b) => b.status === 'error').length
  const warnCount = Object.values(blocks).filter((b) => b.status === 'warning').length

  return (
    <div className="topology">
      <header className="topology__header">
        <h1 className="topology__title">Топология вещания</h1>
        <p className="topology__subtitle">
          Учебно-экспериментальная лаборатория. Кликните на любой блок цепочки, чтобы открыть его панель управления.
        </p>
      </header>

      <TopologyView />

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__label">Здоровье системы</div>
          <div className="row" style={{ alignItems: 'center', gap: 16 }}>
            <HealthDonut value={health} size={70} />
            <div>
              <div className="stat__hint">{errorCount} ошибок · {warnCount} предупреждений</div>
              <div className="stat__hint">{Object.keys(blocks).length} блоков активно</div>
            </div>
          </div>
        </div>
        <div className="stat">
          <div className="stat__label">Совокупный битрейт</div>
          <div className="stat__value">{totalBitrate.toFixed(2)} <span className="muted small">Mbit/s</span></div>
          <Sparkline data={history} />
        </div>
        <div className="stat">
          <div className="stat__label">DVB-S2 заполнение</div>
          <div className="stat__value">{blocks.dvbS2.payloadPercent.toFixed(2)}%</div>
          <div className="stat__hint">Payload {blocks.dvbS2.payloadRate.toFixed(2)} / {blocks.dvbS2.totalDataRate.toFixed(2)} Mbit</div>
        </div>
        <div className="stat">
          <div className="stat__label">Скремблер · ECMG</div>
          <div className="stat__value">{blocks.scrambler.rtt} <span className="muted small">ms</span></div>
          <div className="stat__hint">{blocks.scrambler.ecmgConnected ? 'CONNECTED' : 'DISCONNECTED'} · SCG=5</div>
        </div>
      </div>

      <div className="row">
        <div className="card flex-1">
          <div className="card__header">
            <div className="card__title">Сценарии сбоев</div>
            <span className="muted small">Кликни — внеси сбой в конкретный узел</span>
          </div>
          <div className="card__body" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {SCENARIOS.map(({ key, label, icon: Icon }) => (
              <button key={key} className="scenario-btn" onClick={() => injectFaultOn(key)}>
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="card flex-1">
          <div className="card__header">
            <div className="card__title">Последние события</div>
            <button className="btn" onClick={() => navigate('/log')}>
              Открыть лог <ArrowRight size={13} />
            </button>
          </div>
          <div className="card__body" style={{ padding: 0 }}>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: 70 }}>Время</th>
                  <th style={{ width: 100 }}>Блок</th>
                  <th style={{ width: 70 }}>Тип</th>
                  <th>Событие</th>
                </tr>
              </thead>
              <tbody>
                {log.slice(0, 7).map((e, i) => (
                  <tr key={i} className={`log-row log-row--${e.type.toLowerCase()}`}>
                    <td>{e.time}</td>
                    <td className="cell-text">{e.block}</td>
                    <td>{e.type}</td>
                    <td className="cell-text">{e.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
