import { useState } from 'react'
import { Plus, Edit3, X, RefreshCw, Trash2, Lock } from 'lucide-react'
import clsx from 'clsx'
import {
  WK_INPUT_STREAMS, WK_OUTPUT_PROGRAMS,
  WK_MODULATOR_CARRIERS, WK_IP_STREAMS,
} from '../data/channels.js'
import { useSimulation } from '../store/useSimulation.js'

const MENU = [
  { group: 'Summary', items: [{ value: 'status', label: 'Status' }] },
  { group: 'Monitor', items: [
    { value: 'mon-input', label: 'Input Status' },
    { value: 'mon-output', label: 'Output Status' },
    { value: 'mon-ac', label: 'AC Checked' },
  ]},
  { group: 'Parameters', items: [
    { value: 'ts-config', label: 'TS Config' },
    { value: 'scrambler', label: 'Scrambler' },
    { value: 'modulator', label: 'Modulator' },
    { value: 'ip-stream', label: 'IP Stream' },
  ]},
  { group: 'System', items: [
    { value: 'sys-network', label: 'Network' },
    { value: 'sys-password', label: 'Password' },
    { value: 'sys-config', label: 'Configuration' },
    { value: 'sys-firmware', label: 'Firmware' },
    { value: 'sys-date', label: 'Date | Time' },
    { value: 'sys-log', label: 'Log' },
  ]},
]

export default function ModulatorWKPage() {
  const [active, setActive] = useState('status')

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">WK-3332 · Модулятор/Мукс</div>
          <h1 className="page__title">WK-3332</h1>
          <p className="page__subtitle">QAM-модулятор с поддержкой 32 несущих и встроенного скремблера</p>
        </div>
        <div className="mono muted small">{new Date().toLocaleString('ru-RU')}</div>
      </div>

      <div className="workarea" style={{ gridTemplateColumns: '220px 1fr' }}>
        <div className="panel">
          <div className="panel__body" style={{ padding: 8 }}>
            {MENU.map((g) => (
              <div key={g.group} style={{ marginBottom: 12 }}>
                <div className="sidebar__group-title">{g.group}</div>
                {g.items.map((it) => (
                  <button
                    key={it.value}
                    className={clsx('sidebar__item', active === it.value && 'active')}
                    style={{ width: '100%' }}
                    onClick={() => setActive(it.value)}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel__body">
            {active === 'status' && <SummaryStatus />}
            {active === 'ts-config' && <TSConfig />}
            {active === 'scrambler' && <ScramblerCfg />}
            {active === 'modulator' && <ModulatorCfg />}
            {active === 'ip-stream' && <IPStreamCfg />}
            {active === 'sys-network' && <SysNetwork />}
            {active === 'sys-log' && <SysLog />}
            {(active.startsWith('mon-') || active === 'sys-password' || active === 'sys-config' ||
              active === 'sys-firmware' || active === 'sys-date') && (
              <div className="muted">Раздел "{active}" — параметры мониторинга и системные настройки.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function SummaryStatus() {
  const rows = [
    ['Software Version', '09.02.35 Build 272.00 Feb 28 2023'],
    ['Hardware Version', '02.41.07'],
    ['Web Version', '1.51'],
    ['System Version', '2.20.2.73'],
    ['Product ID', '0d031600-00000010-00000000-00000000'],
    ['Serial Number', '—'],
    ['Manufacturing Date', '—'],
    ['Temperature', '47.74 Degree Celsius'],
    ['VccInt', '1036.38 mV'],
    ['VccAux', '1808.35 mV'],
    ['VccBRam', '1037.84 mV'],
    ['Uptime', '29 Day-19:58:40'],
  ]
  return (
    <table className="table">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <td className="cell-text" style={{ width: 240, color: 'var(--text-muted)' }}>{k}</td>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function TSConfig() {
  const [tab, setTab] = useState('select')
  const [openDialog, setOpenDialog] = useState(false)
  return (
    <>
      <div className="tabs" style={{ marginBottom: 12 }}>
        <button className="tabs__item active">Output TS 1 ▾</button>
        <button className={'tabs__item' + (tab === 'select' ? ' active' : '')} onClick={() => setTab('select')}>Stream Select</button>
        <button className={'tabs__item' + (tab === 'general' ? ' active' : '')} onClick={() => setTab('general')}>General</button>
        <button className={'tabs__item' + (tab === 'pid' ? ' active' : '')} onClick={() => setTab('pid')}>PID PASSTHRU</button>
      </div>

      {tab === 'select' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 1fr', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <strong>Input Streams</strong>
              <span style={{ color: '#ef4444', fontSize: 11 }}>→ Lose</span>
              <span style={{ color: '#10b981', fontSize: 11 }}>→ Locked</span>
            </div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
              <button className="btn" style={{ padding: '2px 6px' }} onClick={() => setOpenDialog(true)}><Plus size={12} /></button>
              <button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button>
              <button className="btn" style={{ padding: '2px 6px' }}><X size={12} /></button>
              <button className="btn" style={{ padding: '2px 6px' }}><Trash2 size={12} /></button>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 6, maxHeight: 360, overflowY: 'auto' }}>
              {WK_INPUT_STREAMS.map((s) => (
                <div key={s.ch} style={{
                  padding: '6px 10px', fontSize: 11.5, fontFamily: 'var(--mono)',
                  borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <span style={{ color: s.status === 'lose' ? '#ef4444' : '#10b981' }}>→</span>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.name} <span className="muted">(prog: {s.prog})</span>
                  </span>
                  <span className="muted">[{s.actual}/{s.max}M]</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'center' }}>
            <label className="checkbox"><input type="checkbox" defaultChecked /> CA Filter</label>
            <label className="checkbox"><input type="checkbox" defaultChecked /> PID Remap</label>
            <button className="btn"><RefreshCw size={12} /> Refresh Input</button>
            <button className="btn"><RefreshCw size={12} /> Refresh Output</button>
            <button className="btn">[===&gt;]</button>
            <button className="btn">[&lt;===]</button>
            <button className="btn">All Input</button>
            <button className="btn">All Output</button>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <strong>Output TS 1</strong>
              <span className="muted small">(prog: 10)</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 11 }}>
              <span style={{ color: '#10b981' }}>→ Normal</span>
              <span style={{ color: '#f59e0b' }}>→ Overflow</span>
              <span className="muted mono" style={{ marginLeft: 'auto' }}>[41.6/50.7M]</span>
            </div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 6, maxHeight: 360, overflowY: 'auto' }}>
              {WK_OUTPUT_PROGRAMS.map((p) => (
                <div key={p.num} style={{
                  padding: '6px 10px', fontSize: 12, borderBottom: '1px solid #f3f4f6',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <input type="checkbox" />
                  <span style={{ width: 18 }}>{p.num}.</span>
                  <span style={{ flex: 1 }}>{p.name}</span>
                  <span className="muted mono small">&lt;={p.from} [{p.pid}]</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <button className="btn btn--primary">Parse program</button>
              <span className="muted small">timeout:</span>
              <input className="field__input" defaultValue="60" style={{ width: 60 }} />
              <span className="muted small">сек</span>
            </div>
          </div>
        </div>
      )}

      {tab === 'general' && <div className="muted">Общие настройки выходного потока…</div>}
      {tab === 'pid' && <div className="muted">PID Passthru конфигурация…</div>}

      {openDialog && <IPStreamDialog onClose={() => setOpenDialog(false)} />}
    </>
  )
}

function IPStreamDialog({ onClose }) {
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginTop: 0 }}>Input IP Stream Config</h3>
        <div className="field field--row"><label className="field__label">Data Interface:</label><select className="field__select"><option>Data1</option><option>Data2</option></select></div>
        <label className="checkbox"><input type="checkbox" /> Unicast</label>
        <div className="field field--row"><label className="field__label">IP Address:</label><input className="field__input" defaultValue="224.2.2.2" /></div>
        <div className="field field--row"><label className="field__label">Step IP:</label><input type="checkbox" /><input className="field__input" defaultValue="1" style={{ width: 60 }} /></div>
        <div className="field field--row"><label className="field__label">IP Address End:</label><input className="field__input" defaultValue="224.2.2.255" /></div>
        <div className="field field--row"><label className="field__label">Port:</label><input className="field__input" defaultValue="1001" /></div>
        <div className="field field--row"><label className="field__label">Step:</label><input type="checkbox" /><input className="field__input" defaultValue="1" style={{ width: 60 }} /></div>
        <div className="field field--row"><label className="field__label">End Port:</label><input className="field__input" defaultValue="1032" /></div>
        <div className="field field--row"><label className="field__label">IGMP Snooping:</label><select className="field__select"><option>Off</option><option>On</option></select></div>
        <div className="field field--row"><label className="field__label">Protocol:</label><select className="field__select"><option>UDP</option><option>RTP</option></select></div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn btn--primary">Add</button>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}

function ScramblerCfg() {
  const [tab, setTab] = useState('cas1')
  const tabs = ['Scr CH 1 ▾', ...Array.from({ length: 6 }, (_, i) => `CAS ${i + 1}`)]
  return (
    <>
      <div className="tabs" style={{ marginBottom: 12 }}>
        {tabs.map((t, i) => (
          <button key={t} className={'tabs__item' + (tab === `cas${i}` ? ' active' : '')} onClick={() => setTab(`cas${i}`)}>{t}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 12 }}>
        <div style={{ border: '1px solid var(--border)', borderRadius: 6, maxHeight: 480, overflowY: 'auto' }}>
          <details open>
            <summary style={{ padding: '6px 10px', cursor: 'pointer', background: '#fafbfc' }}>
              Output TS1 <span className="muted small">(prog: 10)</span>
            </summary>
            {WK_OUTPUT_PROGRAMS.map((p) => (
              <div key={p.num} style={{ padding: '5px 10px 5px 24px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" defaultChecked />
                <span style={{ width: 18 }}>{p.num}.</span>
                <span style={{ flex: 1 }}>{p.name}</span>
                <span style={{ color: '#ef4444' }}>●</span>
              </div>
            ))}
          </details>
          {[2, 3, 4].map((n) => (
            <details key={n}>
              <summary style={{ padding: '6px 10px', cursor: 'pointer', background: '#fafbfc' }}>
                Output TS{n} <span className="muted small">(prog: {n === 2 ? 14 : n === 3 ? 16 : 14})</span>
              </summary>
            </details>
          ))}
        </div>

        <div>
          <label className="checkbox"><input type="checkbox" defaultChecked /> CAS Enable</label>
          <div style={{ display: 'flex', gap: 12, margin: '8px 0' }}>
            <span>ECMG <span style={{ color: '#10b981' }}>●</span></span>
            <span>EMMG <span style={{ color: '#10b981' }}>●</span></span>
          </div>

          {[
            ['ECMG IP Address', '192.168.0.60'],
            ['ECMG Port', '42000'],
            ['ECM CH ID', '27'],
            ['ECM AHEAD (ms)', '5000'],
          ].map(([l, v]) => (
            <div className="field field--row" key={l}>
              <label className="field__label">{l}:</label>
              <input className="field__input" defaultValue={v} />
            </div>
          ))}
          <label className="checkbox"><input type="checkbox" defaultChecked /> Stream Share AC</label>
          {[
            ['EMM PID', '0x005a'],
            ['EMMG Port', '41000'],
          ].map(([l, v]) => (
            <div className="field field--row" key={l}>
              <label className="field__label">{l}:</label>
              <input className="field__input" defaultValue={v} />
            </div>
          ))}
          <div className="field field--row">
            <label className="field__label">EMMG Mode:</label>
            <select className="field__select"><option>TCP</option><option>UDP</option></select>
          </div>
          {[
            ['Super CAS ID', '0x0b000001'],
          ].map(([l, v]) => (
            <div className="field field--row" key={l}>
              <label className="field__label">{l}:</label>
              <input className="field__input" defaultValue={v} />
            </div>
          ))}
          <div className="field field--row">
            <label className="field__label">Protocol Version:</label>
            <select className="field__select"><option>2</option><option>3</option></select>
          </div>
          <label className="checkbox"><input type="checkbox" /> CW Group</label>
          {[
            ['Scrambler IP Address', '192.168.1.138'],
            ['Pmt Private', '0x0B000001'],
            ['Cas Private', '0x0B000001'],
            ['Crypto. Period (sec, 0-65535)', '20'],
            ['Current Period', '62875'],
          ].map(([l, v]) => (
            <div className="field field--row" key={l}>
              <label className="field__label">{l}:</label>
              <input className="field__input" defaultValue={v} />
            </div>
          ))}

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn">Set Program</button>
            <button className="btn">AC Table</button>
            <button className="btn btn--primary">Set CAS</button>
          </div>
        </div>
      </div>
    </>
  )
}

function ModulatorCfg() {
  return (
    <>
      <div className="stat-grid" style={{ marginBottom: 12 }}>
        <div className="stat">
          <div className="stat__label">Center Frequency</div>
          <div className="stat__value">738.000 <span className="muted small">MHz</span></div>
        </div>
        <div className="stat">
          <div className="stat__label">Standard</div>
          <div className="stat__value">J.83A <span className="muted small">DVB-C</span></div>
        </div>
        <div className="stat">
          <div className="stat__label">Level (All Carriers)</div>
          <div className="stat__value">-20.0 <span className="muted small">dBm</span></div>
        </div>
        <div className="stat">
          <div className="stat__label">Channel Info (Alarm/Active/Total)</div>
          <div className="stat__value">0/13/32</div>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>#</th><th>Frequency (MHz)</th><th>Constellation</th><th>Symbol Rate (Ksps)</th>
            <th>Gain offset (dB)</th><th>Status</th><th>Bit (Act/Max)</th><th></th>
          </tr>
        </thead>
        <tbody>
          {WK_MODULATOR_CARRIERS.map((c) => (
            <tr key={c.num}>
              <td>{c.num}</td>
              <td>{c.frequency.toFixed(3)}</td>
              <td>{c.constellation}</td>
              <td>{c.symbolRate}</td>
              <td>{c.gainOffset.toFixed(1)} dB</td>
              <td><span className={clsx('dot-status', c.status === 'active' ? 'dot-status--green' : 'dot-status--gray')} /></td>
              <td className={c.status === 'active' ? '' : 'muted'}>{c.bitActual}/{c.bitMax} M</td>
              <td><button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function IPStreamCfg() {
  return (
    <>
      <div style={{ marginBottom: 12 }}>
        <strong>Channel Info (Alarm/Active/Total):</strong> <span className="mono">0/10/32</span>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>#</th><th>IP Address</th><th>Port</th><th>Protocol</th><th>Pkt Length</th>
            <th>Null PKT Filter</th><th>Data1</th><th>Data2</th><th>Status</th><th>Bit (Act/Max)</th><th></th>
          </tr>
        </thead>
        <tbody>
          {WK_IP_STREAMS.map((s) => (
            <tr key={s.num}>
              <td>{s.num}</td>
              <td>{s.ip}</td>
              <td>{s.port}</td>
              <td>{s.protocol}</td>
              <td>{s.pktLen}</td>
              <td><input type="checkbox" defaultChecked={s.nullFilter} /></td>
              <td><input type="checkbox" defaultChecked={s.data1} /></td>
              <td><input type="checkbox" defaultChecked={s.data2} /></td>
              <td><span className={clsx('dot-status', s.status === 'active' ? 'dot-status--green' : 'dot-status--gray')} /></td>
              <td className={s.status === 'active' ? '' : 'muted'}>{s.bitActual}/{s.bitMax} M</td>
              <td><button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function SysNetwork() {
  return (
    <>
      <div className="field field--row"><label className="field__label">IP address:</label><input className="field__input" defaultValue="192.168.1.138" /></div>
      <div className="field field--row"><label className="field__label">Subnet mask:</label><input className="field__input" defaultValue="255.255.255.0" /></div>
      <div className="field field--row"><label className="field__label">Default gateway:</label><input className="field__input" defaultValue="192.168.1.1" /></div>
      <div className="field field--row"><label className="field__label">DNS Server 1:</label><input className="field__input" defaultValue="8.8.8.8" /></div>
      <div className="field field--row"><label className="field__label">DNS Server 2:</label><input className="field__input" defaultValue="8.8.4.4" /></div>
      <div className="field field--row"><label className="field__label">NTP Server:</label><input className="field__input" defaultValue="pool.ntp.org" /></div>
      <button className="btn btn--primary">Save and reboot</button>
    </>
  )
}

function SysLog() {
  const log = useSimulation((s) => s.log)
  return (
    <table className="table">
      <thead><tr><th>Время</th><th>Уровень</th><th>Сообщение</th></tr></thead>
      <tbody>
        {log.slice(0, 50).map((e, i) => (
          <tr key={i} className={`log-row log-row--${e.type.toLowerCase()}`}>
            <td>{e.time}</td><td>{e.type}</td><td className="cell-text">[{e.block}] {e.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
