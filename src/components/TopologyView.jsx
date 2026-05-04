import { useNavigate } from 'react-router-dom'
import {
  Satellite, Radio, Unlock, Layers, Lock, Cpu, Antenna, RadioTower,
} from 'lucide-react'
import { useSimulation } from '../store/useSimulation.js'
import StatusDot from './StatusDot.jsx'

const NODES = [
  {
    key: 'satellite', icon: Satellite, name: 'Спутник', route: null,
    params: (b) => [`${b.frequency.toFixed(2)} MHz`, `SR ${b.symbolRate} kSps`, `MER ${b.mer.toFixed(1)} dB`],
  },
  {
    key: 'astra', icon: Radio, name: 'ASTRA', route: '/astra',
    params: (b) => [`${b.channels} каналов`, `${(b.bitrate / 1000).toFixed(1)} Mbit/s`],
  },
  {
    key: 'deskin', icon: Unlock, name: 'Дескин', route: '/deskin',
    params: (b) => [b.cas, `CAM ${b.activeCAM}`],
  },
  {
    key: 'mux', icon: Layers, name: 'Мукс VCC', route: '/mux',
    params: (b) => [`${b.programs} программ`, `${b.fillPercent.toFixed(1)}% заполн.`],
  },
  {
    key: 'scrambler', icon: Lock, name: 'Скремблер', route: '/scrambler',
    params: (b) => [`ECMG ${b.ecmgConnected ? '●' : '○'}`, `RTT ${b.rtt}ms`],
  },
  {
    key: 'wk3332', icon: Cpu, name: 'WK-3332', route: '/modulator-wk',
    params: (b) => [`${b.activeStreams}/${b.totalStreams} стримов`, `${b.payload.toFixed(1)} M`],
  },
  {
    key: 'dvbS2', icon: Antenna, name: 'DVB-S2', route: '/modulator-dvb',
    params: (b) => [`${b.payloadPercent.toFixed(1)}% payload`, b.rfOutput ? 'RF: ON' : 'RF: OFF'],
  },
  {
    key: 'air', icon: RadioTower, name: 'Эфир', route: null,
    params: (b) => [`${b.channels} каналов`, `MER ${b.mer.toFixed(1)} dB`],
  },
]

export default function TopologyView() {
  const blocks = useSimulation((s) => s.blocks)
  const running = useSimulation((s) => s.running)
  const navigate = useNavigate()

  return (
    <div className="topology__diagram">
      {/* линия за карточками */}
      <div className="topology__line" />

      {/* анимированные импульсы между блоками — только если симуляция бежит */}
      {running &&
        Array.from({ length: NODES.length - 1 }).map((_, i) => {
          const left = `calc(${(100 / NODES.length) * (i + 0.5)}% + 0px)`
          const widthPct = 100 / NODES.length
          const downstream = NODES[i + 1].key
          const blocked = blocks[downstream].status === 'error'
          return (
            <div
              key={i}
              className="topology__pulse-track"
              style={{
                left,
                width: `${widthPct}%`,
                ['--travel']: `${widthPct}%`,
                opacity: blocked ? 0.2 : 1,
              }}
            >
              <div
                className="topology__pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            </div>
          )
        })}

      {NODES.map(({ key, icon: Icon, name, route, params }) => {
        const block = blocks[key]
        return (
          <button
            key={key}
            className="topology__node"
            onClick={() => route && navigate(route)}
            disabled={!route}
            style={{ cursor: route ? 'pointer' : 'default' }}
          >
            <div className="topology__node-head">
              <span className="topology__node-icon">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <StatusDot status={block.status} />
            </div>
            <div className="topology__node-name">{name}</div>
            <div className="topology__node-params">
              {params(block).map((p, i) => <span key={i}>{p}</span>)}
            </div>
          </button>
        )
      })}
    </div>
  )
}
