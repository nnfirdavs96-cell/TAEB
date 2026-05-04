import clsx from 'clsx'

export default function StatusDot({ status = 'online', size = 8, className }) {
  return (
    <span
      className={clsx('status-dot', `status-dot--${status}`, className)}
      style={{ width: size, height: size }}
      aria-label={status}
    />
  )
}
