import { useState } from 'react'
import { ChevronDown, ChevronRight, Lock, Cpu, Server, HardDrive } from 'lucide-react'
import clsx from 'clsx'
import TabBar from '../components/TabBar.jsx'
import { MUX_DEVICES, MUX_INPUTS, MUX_OUTPUT } from '../data/channels.js'

const MUX_TABS = [
  { value: 'programs', label: 'Список программ' },
  { value: 'epg', label: 'EPG' },
  { value: 'general', label: 'Общие настройки' },
  { value: 'network', label: 'Сетевые настройки' },
  { value: 'firmware', label: 'Обновление ПО' },
]

const CONTROL_TABS = [
  { value: 'network', label: 'Сетевые настройки' },
  { value: 'devices', label: 'Управляемые устройства' },
  { value: 'firmware', label: 'Обновление ПО' },
]

const MOD_TABS = [
  { value: 'input', label: 'Настройка входа и состояние' },
  { value: 'modulator', label: 'Настройки модулятора' },
]

function deviceIcon(type) {
  if (type === 'mux') return Cpu
  if (type === 'control') return Server
  if (type === 'streamer') return HardDrive
  return HardDrive
}

export default function MuxPage() {
  const [selected, setSelected] = useState({ kind: 'mux', id: 276 })
  const [tab, setTab] = useState('programs')
  const [expandedControls, setExpandedControls] = useState({ 810004: true })

  const select = (kind, id) => {
    setSelected({ kind, id })
    if (kind === 'mux') setTab('programs')
    else if (kind === 'control') setTab('network')
    else if (kind === 'modulator') setTab('input')
  }

  const tabs = selected.kind === 'mux' ? MUX_TABS : selected.kind === 'control' ? CONTROL_TABS : MOD_TABS

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">VCC v2.8.24</div>
          <h1 className="page__title">Мукс — VCC Control Center</h1>
          <p className="page__subtitle">Управление мультиплексорами, платами управления и модуляторами</p>
        </div>
      </div>

      <div className="workarea">
        <div className="panel">
          <div className="panel__header">Дерево устройств</div>
          <div className="panel__body" style={{ padding: 8 }}>
            <div className="tree">
              {MUX_DEVICES.map((d) => {
                const Icon = deviceIcon(d.type)
                const isActive = selected.kind === d.type && selected.id === d.id
                return (
                  <div key={d.id}>
                    <div
                      className={clsx('tree__node', isActive && 'active')}
                      onClick={() => {
                        if (d.type === 'control') {
                          setExpandedControls((e) => ({ ...e, [d.id]: !e[d.id] }))
                        }
                        select(d.type, d.id)
                      }}
                    >
                      {d.type === 'control' ? (
                        expandedControls[d.id] ? <ChevronDown size={12} /> : <ChevronRight size={12} />
                      ) : <span style={{ width: 12 }} />}
                      <Icon size={14} />
                      <span style={{ fontSize: 12 }}>{d.name}</span>
                    </div>
                    {d.type === 'control' && expandedControls[d.id] && d.devices?.map((dev) => {
                      const modKey = `${d.id}-${dev.port}`
                      const isModActive = selected.kind === 'modulator' && selected.id === modKey
                      return (
                        <div
                          key={dev.port}
                          className={clsx('tree__node tree__node--child', isModActive && 'active')}
                          onClick={() => select('modulator', modKey)}
                        >
                          <span>[{dev.port}] {dev.type}</span>
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="panel">
          <TabBar tabs={tabs} value={tab} onChange={setTab} />
          <div className="panel__body">
            {selected.kind === 'mux' && tab === 'programs' && <ProgramsTab />}
            {selected.kind === 'mux' && tab === 'epg' && <EpgTab />}
            {selected.kind === 'mux' && tab === 'general' && <GeneralTab />}
            {selected.kind === 'mux' && tab === 'network' && <NetworkTab device="mux" />}
            {selected.kind === 'mux' && tab === 'firmware' && <FirmwareTab />}
            {selected.kind === 'control' && tab === 'network' && <NetworkTab device="control" />}
            {selected.kind === 'control' && tab === 'devices' && <ControlDevicesTab />}
            {selected.kind === 'control' && tab === 'firmware' && <FirmwareTab />}
            {selected.kind === 'modulator' && tab === 'input' && <ModulatorInputTab />}
            {selected.kind === 'modulator' && tab === 'modulator' && <ModulatorTab />}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgramsTab() {
  return (
    <>
      <div className="programs-grid">
        <div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Входы</div>
          {MUX_INPUTS.map((inp) => (
            <details key={inp.id} open={inp.programs.length > 0} style={{ marginBottom: 6 }}>
              <summary style={{ cursor: 'pointer', padding: '4px 0', fontSize: 12.5 }}>
                <strong>Вход {inp.id}:</strong>{' '}
                <span className="muted">
                  Программы ({inp.programs.length}), {inp.tables ? 'Таблицы' : 'Таблиц нет'},
                  PID-ы ({inp.pids}), Нулевые пакеты {inp.tables ? 'есть' : 'нет'}
                </span>
              </summary>
              {inp.programs.length > 0 && (
                <div className="programs-list" style={{ paddingLeft: 14 }}>
                  {inp.programs.map((p) => (
                    <div className="programs-list__item" key={p}>
                      <Lock size={11} className="programs-list__icon" />
                      {p}
                    </div>
                  ))}
                </div>
              )}
            </details>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>
            Выходной поток <span className="muted">({MUX_OUTPUT.length}/{MUX_OUTPUT.length})</span>
          </div>
          <div className="programs-list">
            {MUX_OUTPUT.map((p) => (
              <div className="programs-list__item" key={p}>
                <input type="checkbox" defaultChecked style={{ width: 12, height: 12 }} />
                <Lock size={11} className="programs-list__icon" />
                <span>{p}</span>
              </div>
            ))}
          </div>
          <div className="muted small" style={{ marginTop: 12 }}>
            Дополнительные (unmapped) PID-ы (0/0)
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
        <button className="btn">Сканирование ▾</button>
        <button className="btn">Измерение битрейтов</button>
        <button className="btn">Переназначение PID-ов</button>
      </div>
    </>
  )
}

function EpgTab() {
  return (
    <>
      <label className="checkbox" style={{ marginBottom: 12 }}>
        <input type="checkbox" defaultChecked /> Внедрять компоненты EPG
      </label>
      <div className="field field--row">
        <label className="field__label">☑ Информация о текущей/следующей передаче, мсек:</label>
        <input className="field__input" defaultValue="500" style={{ width: 100 }} />
      </div>
      <div className="field field--row">
        <label className="field__label">☑ Расписание на ближайшие, сут.:</label>
        <input className="field__input" defaultValue="8" style={{ width: 60 }} />
        <span className="muted small">период, мсек:</span>
        <input className="field__input" defaultValue="8000" style={{ width: 80 }} />
      </div>
      <div className="field field--row">
        <label className="field__label">□ Расписание на последующие</label>
      </div>
      <div className="field field--row">
        <label className="field__label">Транслировать расписание:</label>
        <select className="field__select">
          <option>начиная с текущей передачи</option>
          <option>с начала суток</option>
        </select>
      </div>
      <div className="field field--row">
        <label className="field__label">Файл EPG (xmltv):</label>
        <input className="field__input" defaultValue="C:\soft\epg.xml" style={{ width: 240 }} />
        <button className="btn">Обзор…</button>
      </div>

      <table className="table" style={{ marginTop: 14 }}>
        <thead>
          <tr>
            <th>Программа на выходе</th>
            <th>Программа в файле</th>
            <th>PID EPG</th>
            <th>Тип EPG</th>
            <th>ID потока</th>
            <th>ID базовой сети</th>
            <th>№ программы</th>
          </tr>
        </thead>
        <tbody>
          {MUX_OUTPUT.slice(0, 12).map((p, i) => (
            <tr key={p}>
              <td className="cell-text">{p}</td>
              <td className="cell-text">{p}</td>
              <td>0x12</td>
              <td>DVB</td>
              <td>{1000 + i}</td>
              <td>0x100</td>
              <td>{i + 1}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn">Свойства модуля EPG</button>
        <button className="btn">По умолчанию</button>
        <button className="btn btn--primary">Загрузить EPG в устройство</button>
      </div>
    </>
  )
}

function GeneralTab() {
  const tables = [
    ['PAT', '25-500', true, 0],
    ['PMT', '50-500', true, 0],
    ['SDT', '250-2000', true, 0],
    ['TDT', '1000-30000', true, 0],
    ['TOT', '1000-30000', true, 0],
    ['CAT', '50-2000', false, 0],
    ['NET-actual', '100-10000', false, 0],
    ['NET-other', '100-10000', false, 0],
  ]
  return (
    <>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>Внедрять таблицы</div>
      <table className="table">
        <thead>
          <tr><th></th><th>Таблица</th><th>Период (мс)</th><th>Значение</th></tr>
        </thead>
        <tbody>
          {tables.map(([n, p, on, v]) => (
            <tr key={n}>
              <td><input type="checkbox" defaultChecked={on} /></td>
              <td className="cell-text">{n}</td>
              <td>{p}</td>
              <td><input className="field__input" defaultValue={v} style={{ width: 80 }} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Настройка выхода</div>
        <div className="field field--row">
          <label className="field__label">Режим вывода:</label>
          <select className="field__select"><option>ASI</option><option>IP UDP</option></select>
        </div>
        <div className="field field--row">
          <label className="field__label">Битрейт, бит/с:</label>
          <input className="field__input" defaultValue="50700000" style={{ width: 120 }} />
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn">Опросить устройство</button>
        <button className="btn">По умолчанию</button>
        <button className="btn btn--primary">Загрузить в устройство</button>
      </div>
    </>
  )
}

function NetworkTab({ device }) {
  const cfg = device === 'mux'
    ? { ip: '192.168.2.42', mac: '00:42:00:00:01:14' }
    : { ip: '192.168.2.81', mac: '00:81:01:dc:5c:14' }
  return (
    <>
      <div className="field field--row">
        <label className="field__label">IP-адрес устройства:</label>
        <input className="field__input" defaultValue={cfg.ip} />
      </div>
      <div className="field field--row">
        <label className="field__label">TCP-порт:</label>
        <input className="field__input" defaultValue="31145" />
      </div>
      <div className="field field--row">
        <label className="field__label">Маска подсети:</label>
        <input className="field__input" defaultValue="255.255.255.0" />
      </div>
      <div className="field field--row">
        <label className="field__label">Основной шлюз:</label>
        <input className="field__input" defaultValue="192.168.0.1" />
      </div>
      <div className="field field--row">
        <label className="field__label">MAC-адрес:</label>
        <input className="field__input" defaultValue={cfg.mac} readOnly />
      </div>
      <div style={{ marginTop: 8 }}>
        <button className="btn btn--primary">Сохранить</button>
      </div>
    </>
  )
}

function FirmwareTab() {
  return (
    <>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>Загрузка ПО</div>
      <div className="field field--row">
        <label className="field__label">Имя файла:</label>
        <input className="field__input" placeholder="firmware.bin" />
        <button className="btn">Информация о файле</button>
        <button className="btn btn--primary">Загрузить в устройство</button>
      </div>
      <div style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Сбор данных для диагностики</div>
      <button className="btn">Сохранить отчёт в файле</button>
    </>
  )
}

function ControlDevicesTab() {
  return (
    <>
      <div className="field field--row">
        <label className="field__label">Порт №:</label>
        <select className="field__select">{[1,2,3,4,5,6].map(p => <option key={p}>{p}</option>)}</select>
      </div>
      <label className="checkbox"><input type="checkbox" defaultChecked /> Устройство подключено</label>

      <div className="field field--row" style={{ marginTop: 12 }}>
        <label className="field__label">Тип (Аппаратная платформа):</label>
        <select className="field__select"><option>Модулятор DVB-S/S2/T (OEM) (9.1)</option></select>
      </div>
      <div className="field field--row">
        <label className="field__label">Серийный номер:</label>
        <input className="field__input" />
      </div>
      <div className="field field--row">
        <label className="field__label">RS232, скорость:</label>
        <input className="field__input" defaultValue="115200" />
      </div>

      <table className="table" style={{ marginTop: 12 }}>
        <thead><tr><th>#</th><th>Устройство</th><th>Серийный номер</th></tr></thead>
        <tbody>
          <tr><td>1</td><td className="cell-text">Модулятор DVB-S/S2/T (OEM) (9.1)</td><td>n/a</td></tr>
          <tr><td>2</td><td className="cell-text">Модулятор DVB-S/S2/T (OEM) (9.1)</td><td>n/a</td></tr>
          {[3,4,5,6].map(i => <tr key={i}><td>{i}</td><td className="muted cell-text">Не подключено</td><td>—</td></tr>)}
        </tbody>
      </table>
      <button className="btn btn--primary" style={{ marginTop: 12 }}>Определить все устройства</button>
    </>
  )
}

function ModulatorInputTab() {
  const [mode, setMode] = useState('other')
  return (
    <>
      <div className="field field--row">
        <label className="field__label">Режим:</label>
        <label className="checkbox"><input type="radio" checked={mode === 'tuner'} onChange={() => setMode('tuner')} /> Тюнер</label>
        <label className="checkbox"><input type="radio" checked={mode === 'other'} onChange={() => setMode('other')} /> Другой</label>
      </div>
      <div className="field field--row">
        <label className="field__label">Frequency (MHz):</label>
        <input className="field__input" defaultValue="11760.000" disabled={mode === 'other'} />
      </div>
      <div className="field field--row">
        <label className="field__label">Symbol rate (kSymbols):</label>
        <input className="field__input" defaultValue="32000" disabled={mode === 'other'} />
      </div>
      <div className="field field--row">
        <label className="field__label">DiS Power:</label>
        <select className="field__select">
          <option>Off</option><option>Vertical (13V)</option><option>Horizontal (18V)</option>
        </select>
        <label className="checkbox"><input type="checkbox" /> 22kHz Tone</label>
      </div>
      <div className="field field--row">
        <label className="field__label">Состояние:</label>
        <span className="badge badge--green">LOCKED · MER 13.8</span>
      </div>
    </>
  )
}

function ModulatorTab() {
  return (
    <>
      <div className="field field--row">
        <label className="field__label">Тип:</label>
        <label className="checkbox"><input type="radio" name="type" /> DVB-S</label>
        <label className="checkbox"><input type="radio" name="type" defaultChecked /> DVB-S2</label>
        <label className="checkbox"><input type="radio" name="type" /> DVB-T</label>
      </div>
      <div className="field field--row">
        <label className="field__label">Constellation:</label>
        <select className="field__select"><option>8-PSK</option><option>QPSK</option><option>16-APSK</option></select>
      </div>
      <div className="field field--row">
        <label className="field__label">Symbol rate [10–32 000]:</label>
        <input className="field__input" defaultValue="32000" />
      </div>
      <div className="field field--row">
        <label className="field__label">Frame Size:</label>
        <select className="field__select"><option>normal (64800)</option><option>short (16200)</option></select>
      </div>
      <div className="field field--row">
        <label className="field__label">FEC (LDPC):</label>
        <select className="field__select"><option>5/6</option><option>3/4</option><option>2/3</option></select>
      </div>
      <div className="field field--row">
        <label className="field__label">Roll-off-Factor:</label>
        <select className="field__select"><option>0.20</option><option>0.25</option><option>0.35</option></select>
      </div>
      <label className="checkbox"><input type="checkbox" /> Pilots</label>

      <div style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Настройки ВЧ выхода</div>
      <label className="checkbox"><input type="checkbox" defaultChecked /> Включить выход</label>
      <div className="field field--row" style={{ marginTop: 8 }}>
        <label className="field__label">Частота гетеродина (МГц):</label>
        <input className="field__input" defaultValue="10800.000" />
      </div>
      <div className="field field--row">
        <label className="field__label">Выходная частота (МГц):</label>
        <input className="field__input" defaultValue="11760.000" />
      </div>
      <div className="field field--row">
        <label className="field__label">Ослабление ВЧ (дБ):</label>
        <input className="field__input" defaultValue="15" />
      </div>
      <label className="checkbox"><input type="checkbox" /> Инвертировать спектр</label>
      <label className="checkbox" style={{ marginLeft: 12 }}><input type="checkbox" /> Только несущая</label>

      <div style={{ marginTop: 16 }}>
        <button className="btn btn--primary">Загрузить в устройство</button>
      </div>
    </>
  )
}
