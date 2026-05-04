import { useEffect, useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { ASTRA_CHANNELS } from '../data/channels.js'

const NAV = ['Dashboard', 'Sessions', 'Settings', 'Log', 'Help']

export default function AstraPage() {
  const [tab, setTab] = useState('Dashboard')
  const [filter, setFilter] = useState('')
  const [bitrates, setBitrates] = useState(() =>
    Object.fromEntries(ASTRA_CHANNELS.map((c) => [c.name, c.bitrate])),
  )

  // колебания битрейтов каждые 2.5с
  useEffect(() => {
    const id = setInterval(() => {
      setBitrates((prev) => {
        const next = { ...prev }
        for (const c of ASTRA_CHANNELS) {
          const drift = (Math.random() - 0.5) * 100
          next[c.name] = Math.max(500, Math.min(8500, prev[c.name] + drift))
        }
        return next
      })
    }, 2500)
    return () => clearInterval(id)
  }, [])

  const channels = ASTRA_CHANNELS.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()),
  )

  return (
    <div className="astra">
      <div className="astra__nav">
        {NAV.map((n) => (
          <button
            key={n}
            className={'astra__nav-item' + (tab === n ? ' active' : '')}
            onClick={() => setTab(n)}
          >
            {n}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
          <input
            className="astra__search"
            placeholder="Поиск канала…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <button className="astra__nav-action astra__nav-action--ghost">
            <Plus size={12} style={{ marginRight: 4 }} />New Adapter
          </button>
          <button className="astra__nav-action">
            <Plus size={12} style={{ marginRight: 4 }} />New Stream
          </button>
        </div>
      </div>

      <div className="astra__body">
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#9ca3af', fontSize: 13 }}>
          <div>
            <strong style={{ color: '#fff', fontSize: 16 }}>Channels</strong>
            <span style={{ marginLeft: 12 }}>{channels.length} активных</span>
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>
            UDP Multicast 239.71.91.x · ASI Output 1
          </div>
        </div>

        <div className="astra-grid">
          {channels.map((c) => {
            const br = bitrates[c.name]
            const pct = Math.min(100, (br / 8500) * 100)
            const color = pct > 80 ? '#f59e0b' : pct < 20 ? '#ef4444' : '#10b981'
            return (
              <div className="astra-card" key={c.name}>
                <div className="astra-card__name">{c.name}</div>
                <div className="astra-card__bar">
                  <div
                    className="astra-card__bar-fill"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
                <div className="astra-card__meta">
                  <span>{(br / 1000).toFixed(2)} Mbit/s</span>
                  <span>{c.udp}</span>
                </div>
                {c.cc > 0 && (
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#f59e0b' }}>
                    CC: {c.cc}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
