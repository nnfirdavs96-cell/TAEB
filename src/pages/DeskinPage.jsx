import { Unlock, Cpu } from 'lucide-react'
import { useSimulation } from '../store/useSimulation.js'

const CAM_MODULES = [
  { slot: 1, type: 'Conax CAM', state: 'active', card: 'Card-001A', subscribed: 28 },
  { slot: 2, type: 'Conax CAM', state: 'active', card: 'Card-002B', subscribed: 24 },
  { slot: 3, type: 'Irdeto CAM', state: 'active', card: 'Card-003C', subscribed: 18 },
  { slot: 4, type: 'Viaccess CAM', state: 'active', card: 'Card-004D', subscribed: 22 },
  { slot: 5, type: '—', state: 'empty', card: '—', subscribed: 0 },
  { slot: 6, type: '—', state: 'empty', card: '—', subscribed: 0 },
]

export default function DeskinPage() {
  const block = useSimulation((s) => s.blocks.deskin)
  const setField = useSimulation((s) => s.setBlockField)

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">Дескин · Дескремблер CAM</div>
          <h1 className="page__title">Дескин — Дескремблирование</h1>
          <p className="page__subtitle">Управление CAM-модулями и системой условного доступа (CAS)</p>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__label">Активных CAM</div>
          <div className="stat__value">{block.activeCAM}/6</div>
        </div>
        <div className="stat">
          <div className="stat__label">CAS</div>
          <div className="stat__value">{block.cas}</div>
        </div>
        <div className="stat">
          <div className="stat__label">Дескремблировано</div>
          <div className="stat__value">92 <span className="muted small">канала</span></div>
        </div>
        <div className="stat">
          <div className="stat__label">Очередь EMM</div>
          <div className="stat__value">128 <span className="muted small">/ сек</span></div>
        </div>
      </div>

      <div className="card">
        <div className="card__header">
          <div className="card__title">Настройки CAS</div>
          <Unlock size={16} />
        </div>
        <div className="card__body">
          <div className="field field--row">
            <label className="field__label">Тип CAS:</label>
            <select className="field__select" value={block.cas} onChange={(e) => setField('deskin', 'cas', e.target.value)}>
              <option>Conax</option><option>Irdeto</option><option>Viaccess</option><option>Nagra</option>
            </select>
          </div>
          <div className="field field--row">
            <label className="field__label">Mode:</label>
            <select className="field__select"><option>DVB Common Interface</option><option>BISS</option></select>
          </div>
          <div className="field field--row">
            <label className="field__label">EMM rate (msg/s):</label>
            <input className="field__input" defaultValue="128" />
          </div>
          <div className="field field--row">
            <label className="field__label">CW Validity (sec):</label>
            <input className="field__input" defaultValue="10" />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card__header">
          <div className="card__title">CAM-модули</div>
          <Cpu size={16} />
        </div>
        <div className="card__body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Слот</th><th>Тип</th><th>Состояние</th><th>Карта</th><th>Подписки</th></tr>
            </thead>
            <tbody>
              {CAM_MODULES.map((m) => (
                <tr key={m.slot}>
                  <td>{m.slot}</td>
                  <td className="cell-text">{m.type}</td>
                  <td>
                    {m.state === 'active'
                      ? <span className="badge badge--green">ACTIVE</span>
                      : <span className="badge">EMPTY</span>}
                  </td>
                  <td>{m.card}</td>
                  <td>{m.subscribed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
