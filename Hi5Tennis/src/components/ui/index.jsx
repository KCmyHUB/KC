import clsx from 'clsx'

// ─── Button ───────────────────────────────────────────────────────────────────
export function Btn({ variant = 'primary', size = 'md', children, className, ...props }) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed gap-2'
  const variants = {
    primary:   'bg-court-700 text-white hover:bg-court-800 shadow-sm',
    secondary: 'bg-court-50 text-court-700 hover:bg-court-100 border border-court-200',
    accent:    'bg-ball text-gray-900 hover:bg-ball-dark shadow-sm font-bold',
    ghost:     'bg-transparent text-gray-600 hover:bg-gray-100',
    danger:    'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200',
    navy:      'bg-navy text-white hover:bg-navy-light shadow-sm',
    live:      'bg-red-500 text-white hover:bg-red-600 shadow-sm animate-pulse',
  }
  const sizes = {
    xs:   'px-3 py-1.5 text-xs',
    sm:   'px-4 py-2 text-sm',
    md:   'px-5 py-3 text-sm',
    lg:   'px-6 py-3.5 text-base',
    full: 'px-6 py-3.5 text-base w-full',
  }
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className, onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white rounded-2xl shadow-card border border-gray-100',
        onClick && 'cursor-pointer hover:shadow-md transition-shadow active:scale-[0.99]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
const badgeColors = {
  confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  pending:   'bg-amber-50 text-amber-700 border-amber-200',
  awaiting:  'bg-gray-100 text-gray-600 border-gray-200',
  live:      'bg-red-50 text-red-600 border-red-200',
  disputed:  'bg-orange-50 text-orange-700 border-orange-200',
  draft:     'bg-gray-100 text-gray-500 border-gray-200',
  active:    'bg-emerald-50 text-emerald-700 border-emerald-200',
  player:    'bg-blue-50 text-blue-700 border-blue-200',
  captain:   'bg-violet-50 text-violet-700 border-violet-200',
  organizer: 'bg-amber-50 text-amber-700 border-amber-200',
  verified:  'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export function Badge({ status = 'draft', children, dot, className }) {
  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
      badgeColors[status] ?? badgeColors.draft,
      className
    )}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full', {
        'bg-emerald-500': status === 'confirmed' || status === 'active' || status === 'verified',
        'bg-amber-500':   status === 'pending',
        'bg-red-500':     status === 'live',
        'bg-gray-400':    status === 'awaiting' || status === 'draft',
      })} />}
      {children}
    </span>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
const avatarColors = ['bg-court-600', 'bg-navy', 'bg-violet-600', 'bg-amber-500', 'bg-blue-600']

export function Avatar({ initials, size = 'md', color = 0, className }) {
  const sizes = { xs: 'w-7 h-7 text-xs', sm: 'w-8 h-8 text-sm', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' }
  return (
    <div className={clsx(
      'rounded-full flex items-center justify-center font-bold text-white shrink-0',
      sizes[size],
      avatarColors[color % avatarColors.length],
      className
    )}>
      {initials}
    </div>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, error, className, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <input
        className={clsx(
          'w-full px-4 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-court-500 focus:border-transparent transition-all',
          error ? 'border-red-400' : 'border-gray-200',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, options = [], className, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <select
        className={clsx(
          'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900',
          'focus:outline-none focus:ring-2 focus:ring-court-500 focus:border-transparent',
          className
        )}
        {...props}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider({ label }) {
  if (label) return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="text-xs text-gray-400 font-medium">{label}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  )
  return <div className="h-px bg-gray-100 w-full" />
}

// ─── Section Header ───────────────────────────────────────────────────────────
export function SectionHeader({ title, action, actionLabel }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-semibold text-gray-900 text-[15px]">{title}</h2>
      {actionLabel && (
        <button onClick={action} className="text-court-600 text-sm font-medium">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, max = 100, label, color = 'court' }) {
  const pct = Math.min(100, (value / max) * 100)
  const colorMap = {
    court: 'bg-court-600',
    ball:  'bg-ball-dark',
    blue:  'bg-blue-500',
  }
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="font-medium text-gray-700">{label}</span>
          <span className="font-bold text-court-700">{value}/{max}</span>
        </div>
      )}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-500', colorMap[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, desc, action, actionLabel }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center gap-3">
      {Icon && <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
        <Icon className="w-7 h-7 text-gray-400" />
      </div>}
      <div>
        <p className="font-semibold text-gray-700">{title}</p>
        {desc && <p className="text-sm text-gray-400 mt-0.5">{desc}</p>}
      </div>
      {actionLabel && <Btn variant="secondary" size="sm" onClick={action}>{actionLabel}</Btn>}
    </div>
  )
}

// ─── Live Ticker Strip ────────────────────────────────────────────────────────
export function LiveTicker({ updates = [] }) {
  if (!updates.length) return null
  return (
    <div className="bg-red-600 text-white px-4 py-2 flex items-center gap-3 overflow-hidden">
      <span className="shrink-0 flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider">
        <span className="w-2 h-2 bg-white rounded-full animate-ping" />
        LIVE
      </span>
      <div className="overflow-hidden flex-1">
        <p className="text-sm font-medium truncate">
          {updates[0].player} — Line {updates[0].line}: {updates[0].score}
        </p>
      </div>
      <span className="text-xs text-red-200 shrink-0">{updates[0].updatedAt}</span>
    </div>
  )
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────
export function StatPill({ label, value, sub }) {
  return (
    <div className="flex flex-col items-center bg-court-50 rounded-2xl px-4 py-3 gap-0.5 min-w-[72px]">
      <span className="text-2xl font-extrabold text-court-700">{value}</span>
      <span className="text-xs font-semibold text-court-600">{label}</span>
      {sub && <span className="text-[10px] text-gray-400">{sub}</span>}
    </div>
  )
}

// ─── Toggle Chip ─────────────────────────────────────────────────────────────
export function ToggleChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'px-4 py-2 rounded-full text-sm font-medium transition-all',
        active
          ? 'bg-court-700 text-white shadow-sm'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      )}
    >
      {children}
    </button>
  )
}

// ─── Step Indicator ──────────────────────────────────────────────────────────
export function StepIndicator({ current, total }) {
  return (
    <div className="flex gap-1.5 items-center justify-center">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={clsx(
            'h-1.5 rounded-full transition-all',
            i === current ? 'w-5 bg-court-700' : i < current ? 'w-1.5 bg-court-400' : 'w-1.5 bg-gray-200'
          )}
        />
      ))}
    </div>
  )
}
