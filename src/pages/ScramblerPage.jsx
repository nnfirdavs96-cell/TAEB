import { useState } from 'react'
import { Lock, Edit3, X, Tv, Wrench } from 'lucide-react'
import clsx from 'clsx'
import { SCRAMBLER_PROGRAMS, SCRAMBLER_IP_INPUTS } from '../data/channels.js'

const NAV = [
  { value: 'outputs', label: 'Outputs' },
  { value: 'ip', label: 'IP input' },
  { value: 'service', label: 'Service filtering' },
  { value: 'cas', label: 'CAS' },
  { value: 'epg', label: 'EPG' },
  { value: 'settings', label: 'Settings' },
  { value: 'support', label: 'Support' },
  { value: 'help', label: 'Help' },
]

export default function ScramblerPage() {
  const [section, setSection] = useState('service')

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">Crypton Scrambler · COD912IPE-ASI</div>
          <h1 className="page__title">Скремблер Crypton</h1>
          <p className="page__subtitle">Управление CAS, выходами и фильтрацией сервисов</p>
        </div>
      </div>

      <div className="workarea" style={{ gridTemplateColumns: '160px 1fr' }}>
        <div className="panel">
          <div className="panel__body" style={{ padding: 6 }}>
            {NAV.map((n) => (
              <button
                key={n.value}
                className={clsx('sidebar__item', section === n.value && 'active')}
                style={{ width: '100%' }}
                onClick={() => setSection(n.value)}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          {section === 'outputs' && <OutputsSection />}
          {section === 'ip' && <IPSection />}
          {section === 'service' && <ServiceSection />}
          {section === 'cas' && <CASSection />}
          {section === 'epg' && <EPGSection />}
          {section === 'settings' && <SettingsSection />}
          {(section === 'support' || section === 'help') && (
            <div className="panel__body">
              <div className="muted">Раздел "{section}" — техподдержка и документация Crypton Scrambler.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function OutputsSection() {
  const [tab, setTab] = useState(1)
  return (
    <>
      <div className="tabs">
        {[1, 2, 3, 4].map((i) => (
          <button key={i} className={'tabs__item' + (tab === i ? ' active' : '')} onClick={() => setTab(i)}>
            ASI Output {i}
          </button>
        ))}
      </div>
      <div className="panel__body">
        <div className="field field--row">
          <label className="field__label">TS Speed (kbps):</label>
          <input className="field__input" defaultValue="45000" />
        </div>
        <label className="checkbox"><input type="checkbox" defaultChecked /> Channel On</label>
        <div style={{ marginTop: 12 }}>
          <button className="btn btn--primary">Save</button>
        </div>
      </div>
    </>
  )
}

function IPSection() {
  const [tab, setTab] = useState('options')
  return (
    <>
      <div className="tabs">
        <button className={'tabs__item' + (tab === 'options' ? ' active' : '')} onClick={() => setTab('options')}>IP options</button>
        <button className={'tabs__item' + (tab === 'inputs' ? ' active' : '')} onClick={() => setTab('inputs')}>IP inputs</button>
      </div>
      <div className="panel__body">
        {tab === 'options' && (
          <>
            <div className="field field--row">
              <label className="field__label">MAC address:</label>
              <input className="field__input" value="00:01:15:3c:46:5f" readOnly />
            </div>
            <div className="field field--row">
              <label className="field__label">IP address:</label>
              <input className="field__input" defaultValue="192.168.0.110" />
            </div>
            <div className="field field--row">
              <label className="field__label">Encapsulating mode:</label>
              <select className="field__select"><option>UDP</option><option>RTP</option></select>
            </div>
            <div className="field field--row">
              <label className="field__label">Status:</label>
              <span className="badge badge--green">LINK ACTIVE</span>
            </div>
            <button className="btn btn--primary">Save</button>
          </>
        )}
        {tab === 'inputs' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {SCRAMBLER_IP_INPUTS.map((inp) => (
                <div className="card" key={inp.id}>
                  <div className="card__header">
                    <div className="card__title">Input {inp.id}</div>
                    <span className="badge badge--green">LINK ACTIVE</span>
                  </div>
                  <div className="card__body">
                    <div className="field field--row">
                      <label className="field__label">Streaming type:</label>
                      <select className="field__select"><option>Multicast</option><option>Unicast</option></select>
                    </div>
                    <div className="field field--row">
                      <label className="field__label">IP-address:</label>
                      <input className="field__input" defaultValue={inp.ip} />
                    </div>
                    <div className="field field--row">
                      <label className="field__label">Port:</label>
                      <input className="field__input" defaultValue={inp.port} />
                    </div>
                    <div className="field field--row">
                      <label className="field__label">State:</label>
                      <select className="field__select"><option>On</option><option>Off</option></select>
                    </div>
                    <button className="btn btn--primary">Save</button>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn btn--primary" style={{ marginTop: 12 }}>Save All</button>
          </>
        )}
      </div>
    </>
  )
}

function ServiceSection() {
  const [tab, setTab] = useState('filtering')
  const tabs = [
    { value: 'filtering', label: 'Filtering' },
    { value: 'out1', label: 'Output 1' },
    { value: 'out2', label: 'Output 2' },
    { value: 'out3', label: 'Output 3' },
    { value: 'out4', label: 'Output 4' },
  ]
  return (
    <>
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t.value} className={'tabs__item' + (tab === t.value ? ' active' : '')} onClick={() => setTab(t.value)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="panel__body">
        {tab === 'filtering' ? <Filtering /> : <OutputTable num={tab.replace('out', '')} />}
      </div>
    </>
  )
}

function Filtering() {
  return (
    <>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 }}>
        <label className="checkbox"><input type="checkbox" /> Select all</label>
        <span className="muted small">Acquire inputs:</span>
        {[1, 2, 3, 4].map((i) => (
          <label key={i} className="checkbox"><input type="checkbox" /> {i}</label>
        ))}
      </div>

      <details open>
        <summary style={{ cursor: 'pointer', padding: 6, background: '#fafbfc', borderRadius: 4 }}>
          <strong>Input 1</strong>
          <span className="muted mono small" style={{ marginLeft: 12 }}>
            TS ID: 17 · Network ID: 0 · Original Network ID: 17
          </span>
          <button className="btn" style={{ marginLeft: 12, padding: '2px 8px' }}>Acquire</button>
        </summary>
        <table className="table" style={{ marginTop: 8 }}>
          <thead>
            <tr>
              <th>#</th>
              <th>Program name</th>
              <th>Provider</th>
              <th>On output</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {SCRAMBLER_PROGRAMS.map((p) => (
              <tr key={p.num}>
                <td>{p.num}</td>
                <td className="cell-text">{p.name}</td>
                <td className="cell-text">{p.provider}</td>
                <td><input type="checkbox" defaultChecked /></td>
                <td>
                  <button className="btn" style={{ padding: '2px 6px' }}><Tv size={12} /></button>{' '}
                  <button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      {[2, 3, 4].map((n) => (
        <details key={n} style={{ marginTop: 6 }}>
          <summary style={{ cursor: 'pointer', padding: 6, background: '#fafbfc', borderRadius: 4 }}>
            <strong>Input {n}</strong>
            <span className="muted small" style={{ marginLeft: 12 }}>(нет программ)</span>
          </summary>
        </details>
      ))}

      <button className="btn btn--primary" style={{ marginTop: 12 }}>Save</button>
    </>
  )
}

function OutputTable({ num }) {
  return (
    <>
      <div className="muted mono small" style={{ marginBottom: 8 }}>
        TS ID: 17 · Network ID: 0 · Original Network ID: 17
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>#</th><th></th><th>Program name</th><th>Provider</th><th>Source</th>
            <th>PID PMT</th><th>SCG</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {SCRAMBLER_PROGRAMS.map((p) => (
            <tr key={p.num}>
              <td>{p.num}</td>
              <td><Lock size={12} style={{ color: '#f59e0b' }} /></td>
              <td className="cell-text">{p.russian}</td>
              <td className="cell-text">{p.provider}</td>
              <td>Input 1</td>
              <td>{p.pmt}</td>
              <td>5</td>
              <td>
                <button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button>{' '}
                <button className="btn btn--danger" style={{ padding: '2px 6px' }}><X size={12} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <select className="field__select" style={{ marginTop: 12, width: 200 }}>
        <option>Select action…</option>
        <option>Remove selected</option>
        <option>Update SCG</option>
      </select>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card__header">
          <div className="card__title">Легенда</div>
        </div>
        <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
          <div><Lock size={12} style={{ color: '#f59e0b', verticalAlign: 'middle' }} /> CAS Crypton scrambled program</div>
          <div>🔑 Foreign CA_descriptors found</div>
          <div><Edit3 size={12} style={{ verticalAlign: 'middle' }} /> Edit program properties</div>
          <div><X size={12} style={{ verticalAlign: 'middle' }} /> Remove program from output list</div>
        </div>
      </div>
    </>
  )
}

function CASSection() {
  const [tab, setTab] = useState('ecmg')
  return (
    <>
      <div className="tabs">
        <button className={'tabs__item' + (tab === 'ecmg' ? ' active' : '')} onClick={() => setTab('ecmg')}>ECMG</button>
        <button className={'tabs__item' + (tab === 'scg' ? ' active' : '')} onClick={() => setTab('scg')}>SCG</button>
      </div>
      <div className="panel__body">
        {tab === 'ecmg' && (
          <>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>CAS Settings</div>
            <div className="field field--row">
              <label className="field__label">CA_System_Specifier:</label>
              <select className="field__select"><option>Crypton</option><option>Conax</option><option>Irdeto</option></select>
            </div>
            <div className="field field--row">
              <label className="field__label">CA_System_ID:</label>
              <input className="field__input" value="0x4347" readOnly />
            </div>

            <div style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Main ECMG Settings</div>
            <div className="field field--row">
              <label className="field__label">State:</label>
              <select className="field__select"><option>On</option><option>Off</option></select>
            </div>
            <div className="field field--row">
              <label className="field__label">ECMG IP address:</label>
              <input className="field__input" defaultValue="192.168.131.4" />
            </div>
            <div className="field field--row">
              <label className="field__label">ECMG TCP Port:</label>
              <input className="field__input" defaultValue="1940" />
            </div>
            <button className="btn btn--primary" style={{ marginTop: 8 }}>Save</button>
          </>
        )}
        {tab === 'scg' && (
          <>
            {[
              { num: 1, rows: [{ scg: 5, id: '0x1c2d', pid: 4097, rtt: '4/5/58' }] },
              { num: 2, rows: [
                { scg: 5, id: '0x1c2d', pid: 4097, rtt: '5/5/58' },
                { scg: 8, id: '0x1c2d', pid: 4098, rtt: '5/5/58' },
              ]},
              { num: 3, rows: [{ scg: 5, id: '0x1c2d', pid: 4097, rtt: '4/4/57' }] },
              { num: 4, rows: [] },
            ].map(({ num, rows }) => (
              <details key={num} open style={{ marginBottom: 8 }}>
                <summary style={{ cursor: 'pointer', padding: 6, background: '#fafbfc', borderRadius: 4, fontWeight: 500 }}>
                  Output {num}
                </summary>
                <table className="table" style={{ marginTop: 4 }}>
                  <thead>
                    <tr>
                      <th>SCG Name</th><th>ECMG Channel ID</th><th>PID ECM</th>
                      <th>State</th><th>Status</th><th>RTT (min/avg/max)</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={i}>
                        <td>SCG={r.scg}</td>
                        <td>{r.id}</td>
                        <td>{r.pid}</td>
                        <td>On</td>
                        <td><span className="badge badge--green">CONNECTED</span></td>
                        <td>{r.rtt}</td>
                        <td>
                          <button className="btn btn--danger" style={{ padding: '2px 6px' }}><X size={12} /></button>{' '}
                          <button className="btn" style={{ padding: '2px 6px' }}><Edit3 size={12} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="btn" style={{ marginTop: 4 }}>Add</button>
              </details>
            ))}
            <div className="muted small" style={{ marginTop: 12 }}>Maximum amount of groups per output is 16</div>
          </>
        )}
      </div>
    </>
  )
}

function EPGSection() {
  return (
    <div className="panel__body">
      <div className="field field--row">
        <label className="field__label">Stream server IP:</label>
        <input className="field__input" defaultValue="192.168.131.234" />
      </div>
      <div className="field field--row">
        <label className="field__label">Stream server port:</label>
        <input className="field__input" defaultValue="5000" />
      </div>
      <label className="checkbox"><input type="checkbox" /> Enable connection</label>
      <div className="field field--row" style={{ marginTop: 12 }}>
        <label className="field__label">Connection status:</label>
        <span className="badge badge--red">DISCONNECTED</span>
      </div>
      <button className="btn btn--primary" style={{ marginTop: 8 }}>Save</button>
    </div>
  )
}

function SettingsSection() {
  const [tab, setTab] = useState('network')
  const tabs = [
    { value: 'network', label: 'Network' },
    { value: 'snmp', label: 'SNMP' },
    { value: 'auth', label: 'Authentication' },
    { value: 'fw', label: 'Firmware' },
    { value: 'ie', label: 'Import & Export' },
  ]
  return (
    <>
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t.value} className={'tabs__item' + (tab === t.value ? ' active' : '')} onClick={() => setTab(t.value)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="panel__body">
        {tab === 'network' && (
          <>
            <div className="field field--row"><label className="field__label">MAC address:</label><input className="field__input" value="00:01:15:00:00:00" readOnly /></div>
            <div className="field field--row"><label className="field__label">Control IP address:</label><input className="field__input" defaultValue="192.168.131.215" /></div>
            <div className="field field--row"><label className="field__label">Network mask:</label><input className="field__input" defaultValue="255.255.255.0" /></div>
            <div className="field field--row"><label className="field__label">Gateway:</label><input className="field__input" defaultValue="0.0.0.0" /></div>
            <button className="btn btn--primary">Save</button>
          </>
        )}
        {tab === 'snmp' && (
          <>
            <div className="field field--row"><label className="field__label">MAC:</label><input className="field__input" defaultValue="00:01:15:00:00:01" /></div>
            <div className="field field--row"><label className="field__label">IP:</label><input className="field__input" defaultValue="192.168.131.216" /></div>
            <div className="field field--row"><label className="field__label">Network mask:</label><input className="field__input" defaultValue="255.255.255.0" /></div>
            <div className="field field--row"><label className="field__label">Gateway:</label><input className="field__input" defaultValue="0.0.0.0" /></div>
            <div className="field field--row"><label className="field__label">Community:</label><input className="field__input" defaultValue="public" /></div>
            <button className="btn btn--primary">Save</button>
          </>
        )}
        {tab === 'auth' && (
          <>
            <div className="field field--row"><label className="field__label">Login:</label><input className="field__input" defaultValue="admin" /></div>
            <div className="field field--row"><label className="field__label">Current password:</label><input className="field__input" type="password" /></div>
            <div className="field field--row"><label className="field__label">New password:</label><input className="field__input" type="password" /></div>
            <div className="field field--row"><label className="field__label">New password confirmation:</label><input className="field__input" type="password" /></div>
            <button className="btn btn--primary">Save</button>
          </>
        )}
        {tab === 'fw' && (
          <>
            <div className="field field--row"><label className="field__label">Current firmware version:</label><input className="field__input" value="1.0.12" readOnly /></div>
            <div className="field field--row"><label className="field__label">Upload firmware file:</label><input type="file" /><button className="btn btn--primary">Upload</button></div>
          </>
        )}
        {tab === 'ie' && (
          <div style={{ display: 'flex', gap: 16 }}>
            <div className="card flex-1">
              <div className="card__header"><div className="card__title">Import</div></div>
              <div className="card__body"><input type="file" /><br/><button className="btn btn--primary" style={{ marginTop: 8 }}>Import</button></div>
            </div>
            <div className="card flex-1">
              <div className="card__header"><div className="card__title">Export</div></div>
              <div className="card__body"><button className="btn btn--primary">Export</button></div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
