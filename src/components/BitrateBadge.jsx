import clsx from 'clsx'

// мини-полоска заполнения битрейтом канала
export default function BitrateBadge({ value, max = 8000 }) {
  const pct = Math.min(100, (value / max) * 100)
  const variant = pct > 90 ? 'err' : pct > 70 ? 'warn' : 'ok'
  return (
    <div className="bitrate-bar">
      <div
        className={clsx('bitrate-bar__fill', variant !== 'ok' && `bitrate-bar__fill--${variant}`)}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
