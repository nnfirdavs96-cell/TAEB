import { useMemo, useState } from 'react'
import { Search, Download, Trash2 } from 'lucide-react'
import { useSimulation, blockLabel } from '../store/useSimulation.js'

const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'ERROR', label: 'Ошибки' },
  { value: 'WARNING', label: 'Предупреждения' },
  { value: 'INFO', label: 'Инфо' },
]

const BLOCKS = ['all', 'satellite', 'astra', 'deskin', 'mux', 'scrambler', 'wk3332', 'dvbS2', 'air']

export default function LogPage() {
  const log = useSimulation((s) => s.log)
  const clearLog = useSimulation((s) => s.clearLog)
  const [filter, setFilter] = useState('all')
  const [block, setBlock] = useState('all')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => log.filter((e) => {
    if (filter !== 'all' && e.type !== filter) return false
    if (block !== 'all' && e.block !== blockLabel(block)) return false
    if (q && !e.message.toLowerCase().includes(q.toLowerCase())) return false
    return true
  }), [log, filter, block, q])

  const exportCsv = () => {
    const rows = [['Время', 'Блок', 'Тип', 'Событие'], ...filtered.map((e) => [e.time, e.block, e.type, e.message])]
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `broadcastlab-log-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">Журнал событий системы</div>
          <h1 className="page__title">Лог событий</h1>
          <p className="page__subtitle">Хронология всех событий цепочки вещания</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={exportCsv}><Download size={13} /> CSV</button>
          <button className="btn btn--danger" onClick={clearLog}><Trash2 size={13} /> Очистить</button>
        </div>
      </div>

      <div className="filterbar">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={'btn' + (filter === f.value ? ' btn--primary' : '')}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}

        <select className="field__select" value={block} onChange={(e) => setBlock(e.target.value)}>
          {BLOCKS.map((b) => <option key={b} value={b}>{b === 'all' ? 'Все блоки' : blockLabel(b)}</option>)}
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto', flex: '0 0 280px' }}>
          <Search size={14} className="muted" />
          <input
            className="field__input"
            placeholder="Поиск по событиям…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ flex: 1 }}
          />
        </div>

        <span className="muted small">{filtered.length} / {log.length}</span>
      </div>

      <div className="card">
        <div className="card__body" style={{ padding: 0, maxHeight: 'calc(100vh - 320px)', overflowY: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 90 }}>Время</th>
                <th style={{ width: 120 }}>Блок</th>
                <th style={{ width: 110 }}>Тип</th>
                <th>Событие</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => (
                <tr key={i} className={`log-row log-row--${e.type.toLowerCase()}`}>
                  <td>{e.time}</td>
                  <td className="cell-text">{e.block}</td>
                  <td>{e.type}</td>
                  <td className="cell-text">{e.message}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="4" className="muted" style={{ textAlign: 'center', padding: 24 }}>
                  Нет событий, соответствующих фильтрам
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
