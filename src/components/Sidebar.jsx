import { NavLink } from 'react-router-dom'
import {
  LayoutGrid, Satellite, Unlock, Layers, Lock,
  Radio, Antenna, Calendar, FileText,
} from 'lucide-react'

const ITEMS = [
  { group: 'Обзор', items: [
    { to: '/', label: 'Топология', icon: LayoutGrid },
    { to: '/log', label: 'Лог событий', icon: FileText },
  ]},
  { group: 'Цепочка вещания', items: [
    { to: '/astra', label: 'ASTRA', icon: Satellite },
    { to: '/deskin', label: 'Дескин', icon: Unlock },
    { to: '/mux', label: 'Мукс VCC', icon: Layers },
    { to: '/scrambler', label: 'Скремблер', icon: Lock },
    { to: '/modulator-wk', label: 'WK-3332', icon: Radio },
    { to: '/modulator-dvb', label: 'DVB-S2 Trophy', icon: Antenna },
  ]},
  { group: 'Сервисы', items: [
    { to: '/epg', label: 'EPG сервер', icon: Calendar },
  ]},
]

export default function Sidebar() {
  return (
    <nav className="sidebar">
      {ITEMS.map((g) => (
        <div className="sidebar__group" key={g.group}>
          <div className="sidebar__group-title">{g.group}</div>
          {g.items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => 'sidebar__item' + (isActive ? ' active' : '')}
            >
              <Icon size={15} strokeWidth={1.7} />
              {label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
