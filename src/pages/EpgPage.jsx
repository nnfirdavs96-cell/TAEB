import { Calendar, FileText, Upload, Download } from 'lucide-react'
import { MUX_OUTPUT } from '../data/channels.js'

const PROGRAM_SCHEDULE = [
  { time: '12:00', title: 'Утренние новости', duration: 30 },
  { time: '12:30', title: 'Прогноз погоды', duration: 5 },
  { time: '12:35', title: 'Документальный фильм: Спутники Земли', duration: 55 },
  { time: '13:30', title: 'Деловые новости', duration: 25 },
  { time: '13:55', title: 'Реклама', duration: 5 },
  { time: '14:00', title: 'Художественный фильм', duration: 110 },
  { time: '15:50', title: 'Мультсериал', duration: 25 },
  { time: '16:15', title: 'Спорт-обзор', duration: 45 },
]

export default function EpgPage() {
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">EPG Server · Electronic Program Guide</div>
          <h1 className="page__title">EPG сервер</h1>
          <p className="page__subtitle">Загрузка и распределение расписаний по выходному потоку</p>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__label">Статус сервера</div>
          <div className="stat__value" style={{ color: '#10b981' }}>RUNNING</div>
        </div>
        <div className="stat">
          <div className="stat__label">Каналов в EPG</div>
          <div className="stat__value">{MUX_OUTPUT.length}</div>
        </div>
        <div className="stat">
          <div className="stat__label">Глубина расписания</div>
          <div className="stat__value">8 <span className="muted small">сут.</span></div>
        </div>
        <div className="stat">
          <div className="stat__label">Последнее обновление</div>
          <div className="stat__value mono small">9 мин назад</div>
        </div>
      </div>

      <div className="row">
        <div className="card flex-1">
          <div className="card__header">
            <div className="card__title">Источник EPG</div>
            <FileText size={16} />
          </div>
          <div className="card__body">
            <div className="field field--row">
              <label className="field__label">URL источника:</label>
              <input className="field__input" defaultValue="https://epg.example.com/feed.xmltv" />
            </div>
            <div className="field field--row">
              <label className="field__label">Локальный файл:</label>
              <input className="field__input" defaultValue="C:\soft\epg.xml" />
              <button className="btn">Обзор…</button>
            </div>
            <div className="field field--row">
              <label className="field__label">Период обновления (мин):</label>
              <input className="field__input" defaultValue="60" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button className="btn"><Download size={13} /> Скачать сейчас</button>
              <button className="btn btn--primary"><Upload size={13} /> Опубликовать</button>
            </div>
          </div>
        </div>

        <div className="card flex-1">
          <div className="card__header">
            <div className="card__title">Расписание сегодня</div>
            <Calendar size={16} />
          </div>
          <div className="card__body" style={{ padding: 0, maxHeight: 360, overflowY: 'auto' }}>
            <table className="table">
              <thead>
                <tr><th>Время</th><th>Передача</th><th>Длит.</th></tr>
              </thead>
              <tbody>
                {PROGRAM_SCHEDULE.map((p) => (
                  <tr key={p.time}>
                    <td>{p.time}</td>
                    <td className="cell-text">{p.title}</td>
                    <td>{p.duration} мин</td>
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
