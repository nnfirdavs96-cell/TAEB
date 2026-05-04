import { useEffect, useState } from 'react'
import { Plus, RefreshCw, X } from 'lucide-react'
import TabBar from '../components/TabBar.jsx'
import { useSimulation } from '../store/useSimulation.js'

const TABS = [
  { value: 'system', label: 'System' },
  { value: 'network', label: 'Network' },
  { value: 'inputs', label: 'Inputs' },
  { value: 'output', label: 'Output' },
]

const FEC_OPTIONS = [
  'QPSK - 1/2', 'QPSK - 2/3', 'QPSK - 3/4', 'QPSK - 5/6',
  '8PSK - 2/3', '8PSK - 3/4', '8PSK - 5/6',
  '16APSK - 2/3', '16APSK - 3/4',
]

// Карта эффективности кодирования (бит на символ × FEC rate × 0.85 [overhead])
const FEC_BITS = {
  'QPSK - 1/2': 2 * 0.5,
  'QPSK - 2/3': 2 * 2 / 3,
  'QPSK - 3/4': 2 * 0.75,
  'QPSK - 5/6': 2 * 5 / 6,
  '8PSK - 2/3': 3 * 2 / 3,
  '8PSK - 3/4': 3 * 0.75,
  '8PSK - 5/6': 3 * 5 / 6,
  '16APSK - 2/3': 4 * 2 / 3,
  '16APSK - 3/4': 4 * 0.75,
}

export default function ModulatorDVBPage() {
  const [tab, setTab] = useState('output')

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">Trophy DVB-S2 Modulator</div>
          <h1 className="page__title">Trophy DVB-S2</h1>
          <p className="page__subtitle">Спутниковый модулятор последней мили вещательной цепочки</p>
        </div>
      </div>

      <div className="panel">
        <TabBar tabs={TABS} value={tab} onChange={setTab} />
        <div className="panel__body">
          {tab === 'system' && <SystemTab />}
          {tab === 'network' && <NetworkTab />}
          {tab === 'inputs' && <InputsTab />}
          {tab === 'output' && <OutputTab />}
        </div>
      </div>
    </div>
  )
}

function SystemTab() {
  return (
    <>
      <div className="field field--row"><label className="field__label">Serial No:</label><input className="field__input" value="0x1C000134" readOnly /></div>
      <div className="field field--row"><label className="field__label">Hardware ID:</label><input className="field__input" value="0x01A2" readOnly /></div>
      <div className="field field--row">
        <label className="field__label">FW / SW version:</label>
        <input className="field__input" value="2.03 / 2.10 build 952" readOnly />
        <button className="btn">Update</button>
      </div>
      <div className="field field--row">
        <label className="field__label">Input mode:</label>
        <select className="field__select"><option>IP</option><option>ASI</option></select>
      </div>
      <div className="field field--row"><label className="field__label">Billing server:</label><input className="field__input" /></div>
      <div className="field field--row">
        <label className="field__label">PCR Restamping:</label>
        <select className="field__select"><option>Disabled</option><option>Enabled</option></select>
      </div>
      <div className="field field--row" style={{ marginTop: 12 }}>
        <label className="field__label">System configuration:</label>
        <button className="btn">Backup</button>
        <button className="btn">Restore</button>
        <button className="btn">Add key</button>
        <button className="btn">Change password</button>
      </div>
      <button className="btn btn--primary" style={{ marginTop: 12 }}>Accept</button>
    </>
  )
}

function NetworkTab() {
  return (
    <>
      <div className="field field--row"><label className="field__label">IP address:</label><input className="field__input" defaultValue="10.10.10.25" /></div>
      <div className="field field--row"><label className="field__label">Subnet mask:</label><input className="field__input" defaultValue="255.255.255.0" /></div>
      <div className="field field--row"><label className="field__label">Default gateway:</label><input className="field__input" defaultValue="10.10.10.1" /></div>
      <div className="field field--row"><label className="field__label">DNS Server 1:</label><input className="field__input" defaultValue="8.8.8.8" /></div>
      <div className="field field--row"><label className="field__label">DNS Server 2:</label><input className="field__input" defaultValue="8.8.4.4" /></div>
      <div className="field field--row"><label className="field__label">NTP Server:</label><input className="field__input" defaultValue="0.debian.pool.ntp.org" /></div>
      <button className="btn btn--primary" style={{ marginTop: 12 }}>Save and reboot</button>
    </>
  )
}

function InputsTab() {
  return (
    <>
      <table className="table">
        <thead>
          <tr><th>#</th><th>Protocol</th><th>[Address:]Port</th><th>Programs</th><th></th><th></th></tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td><td>UDP</td><td>224.2.2.2:2018</td><td>12</td>
            <td><button className="btn" style={{ padding: '2px 6px' }}><RefreshCw size={12} /></button></td>
            <td><button className="btn btn--danger" style={{ padding: '2px 6px' }}><X size={12} /></button></td>
          </tr>
        </tbody>
      </table>
      <button className="btn" style={{ marginTop: 12 }}><Plus size={12} /> Добавить поток</button>
    </>
  )
}

function OutputTab() {
  const setBlockField = useSimulation((s) => s.setBlockField)
  const dvbState = useSimulation((s) => s.blocks.dvbS2)
  const addLog = useSimulation((s) => s.addLog)

  const [symbolRate, setSymbolRate] = useState(32000)
  const [modFec, setModFec] = useState('8PSK - 3/4')
  const [rfOn, setRfOn] = useState(dvbState.rfOutput)
  const [rolloff, setRolloff] = useState('0.35')

  const totalDataRate = +(symbolRate * FEC_BITS[modFec] / 1000).toFixed(3)
  const payloadRate = dvbState.payloadRate
  const payloadPct = totalDataRate > 0 ? (payloadRate / totalDataRate) * 100 : 0
  const overflow = payloadPct > 100
  const warn = payloadPct > 90 && !overflow

  // обновляем глобальный стейт при изменении symbolRate / modFec
  useEffect(() => {
    setBlockField('dvbS2', 'totalDataRate', totalDataRate)
    setBlockField('dvbS2', 'payloadPercent', +payloadPct.toFixed(2))
    if (overflow) addLog('dvbS2', 'ERROR', `Overflow: payload ${payloadPct.toFixed(1)}% (TS rate ${totalDataRate.toFixed(2)})`)
  }, [totalDataRate]) // eslint-disable-line

  const toggleRf = () => {
    setRfOn(!rfOn)
    setBlockField('dvbS2', 'rfOutput', !rfOn)
    addLog('dvbS2', !rfOn ? 'INFO' : 'WARNING', !rfOn ? 'RF Output включён' : 'RF Output выключен — Эфир теряет сигнал')
  }

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 6 }}>
          <div className="muted small">
            Total data rate: <strong className="mono">{totalDataRate.toFixed(3)} Mbit</strong>
          </div>
          <div className="mono small" style={{ color: overflow ? '#ef4444' : warn ? '#f59e0b' : '#10b981' }}>
            Payload rate: {payloadRate.toFixed(3)} Mbit ({payloadPct.toFixed(2)}%)
          </div>
        </div>
        <div className="progress">
          <div
            className="progress__fill"
            style={{
              width: `${Math.min(100, payloadPct)}%`,
              background: overflow ? '#ef4444' : warn ? '#f59e0b' : '#2563eb',
            }}
          />
          <div className="progress__label">{payloadPct.toFixed(2)}%</div>
        </div>
        <div className="muted small" style={{ marginTop: 4, color: '#f59e0b', textAlign: 'right' }}>
          Subs rate: 0 Mbit (0%)
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div className="field field--row"><label className="field__label">Output Frequency (MHz):</label><input className="field__input" defaultValue="1450" /></div>
        <div className="field field--row">
          <label className="field__label">Symbol Rate (kSpS):</label>
          <input className="field__input" type="number" value={symbolRate} onChange={(e) => setSymbolRate(+e.target.value)} />
        </div>
        <div className="field field--row">
          <label className="field__label">Modulation - FEC:</label>
          <select className="field__select" value={modFec} onChange={(e) => setModFec(e.target.value)}>
            {FEC_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field field--row">
          <label className="field__label">Roll-off:</label>
          <select className="field__select" value={rolloff} onChange={(e) => setRolloff(e.target.value)}>
            <option>0.35</option><option>0.25</option><option>0.20</option>
          </select>
        </div>
        <div className="field field--row">
          <label className="field__label">FEC Frame length:</label>
          <select className="field__select"><option>Normal</option><option>Short</option></select>
        </div>
        <div className="field field--row">
          <label className="field__label">Pilot tone:</label>
          <select className="field__select"><option>Off</option><option>On</option></select>
        </div>
        <div className="field field--row">
          <label className="field__label">Spectrum inversion:</label>
          <select className="field__select"><option>On</option><option>Off</option></select>
        </div>
        <div className="field field--row"><label className="field__label">Output attenuation (dB):</label><input className="field__input" defaultValue="0" /></div>
        <div className="field field--row">
          <label className="field__label">RF Output:</label>
          <select className="field__select" value={rfOn ? 'On' : 'Off'} onChange={toggleRf}>
            <option>On</option><option>Off</option>
          </select>
        </div>
      </div>

      <button className="btn btn--primary" style={{ marginTop: 16 }}>Accept</button>

      {overflow && (
        <div className="card" style={{ marginTop: 12, borderColor: '#ef4444' }}>
          <div className="card__body" style={{ color: '#ef4444' }}>
            <strong>Overflow:</strong> Payload превышает Total data rate. Уменьшите количество программ либо увеличьте Symbol Rate / выберите более высокую модуляцию.
          </div>
        </div>
      )}
    </>
  )
}
