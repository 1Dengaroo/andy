import {
  ChevronDown,
  History,
  Plus,
  Settings,
  SlidersHorizontal,
  Sun,
  TrendingUp
} from 'lucide-react';

/* ── Evenday "Warm Terracotta" palette ──
   Scoped CSS variables: light values by default, warm charcoal values under the portfolio's
   `dark` class. Pure CSS (no JS theme reads), so there is no flash or hydration mismatch. */
export const EVENDAY_THEME = [
  '[--ev-canvas:#faf9f5] dark:[--ev-canvas:#191816]',
  '[--ev-sidebar:#f2efe9] dark:[--ev-sidebar:#201f1c]',
  '[--ev-surface:#ffffff] dark:[--ev-surface:#252420]',
  '[--ev-selected:#eae5da] dark:[--ev-selected:#312f2a]',
  '[--ev-ink:#1f1e1c] dark:[--ev-ink:#f4f2ec]',
  '[--ev-ink2:#6a665d] dark:[--ev-ink2:#9e9a90]',
  '[--ev-line:#e5e0d5] dark:[--ev-line:#35332e]',
  '[--ev-clay:#bd5836] dark:[--ev-clay:#d97757]',
  '[--ev-glow:rgba(189,88,54,0.12)] dark:[--ev-glow:rgba(217,119,87,0.14)]',
  '[--ev-green:#16a34a] dark:[--ev-green:#22c55e]',
  '[--ev-pill-bg:#dcfce7] dark:[--ev-pill-bg:#243a28]',
  '[--ev-pill-fg:#166534] dark:[--ev-pill-fg:#4ade80]',
  '[--ev-cat-a:#008a17] dark:[--ev-cat-a:#0aac23]',
  '[--ev-cat-b:#f2a600] dark:[--ev-cat-b:#d28e05]',
  '[--ev-cat-c:#00b894] dark:[--ev-cat-c:#00a888]'
].join(' ');

export const EVENDAY_INK = 'var(--ev-ink)';
export const EVENDAY_INK_SECONDARY = 'var(--ev-ink2)';
export const EVENDAY_CANVAS = 'var(--ev-canvas)';
export const EVENDAY_LINE = 'var(--ev-line)';
export const EVENDAY_CLAY = 'var(--ev-clay)';
export const EVENDAY_PANEL = {
  backgroundColor: 'var(--ev-surface)',
  border: `1px solid ${EVENDAY_LINE}`
} as const;

/* Button fill is the same clay in both live themes; white on it is 4.6:1 */
const CLAY_BUTTON = 'bg-[#bd5836] text-white';
const SECONDARY = { color: EVENDAY_INK_SECONDARY } as const;
const GAUGE_ARC = 'M12 54A48 48 0 0 1 108 54';

const NAV = [
  { label: 'Today', Icon: Sun },
  { label: 'History', Icon: History },
  { label: 'Plan', Icon: SlidersHorizontal }
] as const;

const SPEND_STATS = [
  { label: 'Left this month', value: '$1,462.17' },
  { label: 'Spent today', value: '$24.20' },
  { label: 'Days left', value: '5' }
] as const;

const RUNWAY = [
  { label: 'Month gone', percent: 87 },
  { label: 'Money spent', percent: 37 }
] as const;

const CATEGORIES = [
  { label: 'Groceries', amount: '$335.70', percent: 39, color: 'var(--ev-cat-a)' },
  { label: 'Food & dining', amount: '$186.15', percent: 22, color: 'var(--ev-cat-b)' },
  { label: 'Shopping', amount: '$96.99', percent: 11, color: 'var(--ev-cat-c)' }
] as const;

/* The Today view's green semicircle gauge. The viewBox leaves room around the stroke and overflow
   stays visible, so pixel rounding at small sizes never shaves the round caps. */
export function EvendayGauge({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg
      viewBox="6 0 108 60"
      fill="none"
      strokeWidth="8"
      strokeLinecap="round"
      aria-hidden="true"
      className={`overflow-visible ${className ?? ''}`}
    >
      <path d={GAUGE_ARC} style={{ stroke: EVENDAY_LINE }} />
      <path
        d={GAUGE_ARC}
        pathLength={100}
        strokeDasharray="92 100"
        style={{ stroke: 'var(--ev-green)' }}
      />
    </svg>
  );
}

/* Daily number with muted cents, as in the live app */
export function EvendayAmount({ className }: { className?: string }): React.JSX.Element {
  return (
    <span
      className={`block font-bold leading-none tracking-tight ${className ?? ''}`}
      style={{ fontFamily: 'var(--font-space-grotesk)' }}
    >
      $273<span style={SECONDARY}>.07</span>
    </span>
  );
}

export function EvendayAheadPill({ className }: { className?: string }): React.JSX.Element {
  return (
    <span
      className={`flex w-fit items-center gap-1 rounded-full py-0.5 text-[10px] font-medium leading-none ${className ?? ''}`}
      style={{ backgroundColor: 'var(--ev-pill-bg)', color: 'var(--ev-pill-fg)' }}
    >
      <TrendingUp className="size-2.5" />
      Ahead
    </span>
  );
}

function Bar({ percent, color }: { percent: number; color: string }): React.JSX.Element {
  return (
    <div
      className="mt-1 h-1 overflow-hidden rounded-full"
      style={{ backgroundColor: EVENDAY_LINE }}
    >
      <div className="h-full" style={{ width: `${percent}%`, backgroundColor: color }} />
    </div>
  );
}

function Sidebar(): React.JSX.Element {
  return (
    <div
      className="hidden w-40 shrink-0 flex-col p-2.5 text-[11px] leading-none sm:flex"
      style={{ backgroundColor: 'var(--ev-sidebar)', borderRight: `1px solid ${EVENDAY_LINE}` }}
    >
      <div className="flex items-center gap-1.5 px-1.5 py-1 text-xs font-semibold">
        <svg viewBox="4 16 56 28" className="w-4" fill="currentColor">
          <path d="M12 36A20 20 0 0 1 52 36Z" style={{ fill: EVENDAY_CLAY }} />
          <rect x="4" y="40" width="56" height="4" rx="2" />
        </svg>
        Evenday
      </div>
      <div
        className={`mt-2 flex items-center gap-1.5 rounded-md px-2 py-1.5 font-medium ${CLAY_BUTTON}`}
      >
        <Plus className="size-3" />
        Add expense
        <span className="ml-auto rounded-sm border border-current px-1 py-0.5 text-[8px]">N</span>
      </div>
      <div className="mt-2 flex flex-col gap-0.5">
        {NAV.map(({ label, Icon }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 rounded-md px-2 py-1.5"
            style={label === 'Today' ? { backgroundColor: 'var(--ev-selected)' } : SECONDARY}
          >
            <Icon className="size-3" />
            {label}
          </div>
        ))}
      </div>
      <div
        className="mt-auto px-1.5 pt-2.5 text-[9px]"
        style={{ borderTop: `1px solid ${EVENDAY_LINE}` }}
      >
        <div className="flex justify-between">
          <span className="font-medium">Dec 2026</span>
          <span style={SECONDARY}>5 days left</span>
        </div>
        <div className="my-1.5">
          <Bar percent={63} color={EVENDAY_CLAY} />
        </div>
        <span style={SECONDARY}>$1,462.17 left of $2,313</span>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 px-1.5 py-1" style={SECONDARY}>
        <Settings className="size-3" />
        Settings
      </div>
    </div>
  );
}

function SpendCard(): React.JSX.Element {
  return (
    <div className="rounded-xl" style={EVENDAY_PANEL}>
      <div className="flex items-end justify-between gap-3 p-3 sm:py-2.5">
        <div>
          <span className="block text-[11px] leading-none" style={SECONDARY}>
            You can spend today
          </span>
          <EvendayAmount className="mt-2 text-3xl" />
          <EvendayAheadPill className="mt-2 px-2" />
        </div>
        <EvendayGauge className="w-24 shrink-0" />
      </div>
      <div
        className="hidden grid-cols-3 sm:grid"
        style={{ borderTop: `1px solid ${EVENDAY_LINE}` }}
      >
        {SPEND_STATS.map(({ label, value }, i) => (
          <div
            key={label}
            className="px-3 py-1.5 leading-none"
            style={i > 0 ? { borderLeft: `1px solid ${EVENDAY_LINE}` } : undefined}
          >
            <span className="block text-[10px]" style={SECONDARY}>
              {label}
            </span>
            <span className="mt-1 block text-xs font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickAdd(): React.JSX.Element {
  const field = 'flex h-6 items-center whitespace-nowrap rounded-md px-2';
  const border = { border: `1px solid ${EVENDAY_LINE}` };

  return (
    <div className="flex gap-1.5 rounded-xl p-1.5 text-[10px] leading-none" style={EVENDAY_PANEL}>
      <span className={`${field} w-14 shrink-0`} style={{ ...border, ...SECONDARY }}>
        $ 0.00
      </span>
      <span className={`${field} min-w-0 flex-1`} style={{ ...border, ...SECONDARY }}>
        Note (optional)
      </span>
      <span className={`${field} hidden shrink-0 gap-1 sm:flex`} style={border}>
        No category
        <ChevronDown className="size-2.5" />
      </span>
      {/* Mobile has no sidebar, so this carries the live app's clay "Add expense" action */}
      <span className={`${field} shrink-0 font-medium sm:hidden ${CLAY_BUTTON}`}>Add expense</span>
      <span className={`${field} hidden shrink-0 font-medium sm:flex`} style={border}>
        Add expense
      </span>
    </div>
  );
}

function PanelHeading({ title, note }: { title: string; note: string }): React.JSX.Element {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-[11px] font-semibold">{title}</span>
      <span style={SECONDARY}>{note}</span>
    </div>
  );
}

function MonthPanels(): React.JSX.Element {
  const panel = 'flex min-w-0 flex-col gap-2 rounded-xl px-3 py-2.5';

  return (
    <div className="hidden grid-cols-2 gap-2 text-[10px] leading-none sm:grid">
      <div className={panel} style={EVENDAY_PANEL}>
        <PanelHeading title="Month runway" note="Day 27 of 31" />
        <span className="font-semibold">$1,462.17 left of $2,313.00</span>
        {RUNWAY.map(({ label, percent }) => (
          <div key={label}>
            <div className="flex justify-between" style={SECONDARY}>
              <span>{label}</span>
              <span>{percent}%</span>
            </div>
            <Bar percent={percent} color={EVENDAY_CLAY} />
          </div>
        ))}
        <span className="font-medium" style={{ color: 'var(--ev-pill-fg)' }}>
          On pace to finish $1,336.13 under
        </span>
      </div>
      <div className={panel} style={EVENDAY_PANEL}>
        <PanelHeading title="Top categories" note="This month" />
        {CATEGORIES.map(({ label, amount, percent, color }) => (
          <div key={label}>
            <div className="flex gap-2">
              <span>{label}</span>
              <span className="ml-auto font-medium">{amount}</span>
              <span className="w-6 text-right" style={SECONDARY}>
                {percent}%
              </span>
            </div>
            <Bar percent={percent} color={color} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Static mock of Evenday's Today workspace — decorative, hidden from assistive tech.
   Below `sm` only the heading, daily number and quick-add bar show, so the modal fits. */
export function MockEvendayToday(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="flex select-none"
      style={{
        backgroundColor: EVENDAY_CANVAS,
        color: EVENDAY_INK,
        borderBottom: `1px solid ${EVENDAY_LINE}`
      }}
    >
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:px-4 sm:py-2.5">
        <div className="flex items-baseline gap-2 pr-8 leading-5">
          <span className="text-base font-semibold leading-5">Today</span>
          <span className="text-[11px]" style={SECONDARY}>
            Sunday, Dec 27
          </span>
        </div>
        <SpendCard />
        <QuickAdd />
        <MonthPanels />
      </div>
    </div>
  );
}
