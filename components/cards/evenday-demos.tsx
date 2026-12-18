import { useId } from 'react';

/* ── Evenday v3 "Morning Light Fintech" palette ──
   Scoped CSS variables: light values by default, dusk values under the portfolio's `dark`
   class. Pure CSS (no JS theme reads), so there is no flash or hydration mismatch. */
export const EVENDAY_THEME = [
  '[--ev-paper:#f5f3ee] dark:[--ev-paper:#0d1117]',
  '[--ev-surface:#ffffff] dark:[--ev-surface:#151c26]',
  '[--ev-ink:#141414] dark:[--ev-ink:#f1f5f9]',
  '[--ev-ink2:#5f5f5a] dark:[--ev-ink2:#9aa6b5]',
  '[--ev-line:#e4e0d6] dark:[--ev-line:#263040]',
  '[--ev-track:#e9e5da] dark:[--ev-track:#232c3a]',
  '[--ev-tick:#bdb8aa] dark:[--ev-tick:#3a4556]',
  '[--ev-edge:rgba(20,20,20,0.1)] dark:[--ev-edge:rgba(255,255,255,0.1)]',
  '[--ev-dot:rgba(20,20,20,0.12)] dark:[--ev-dot:rgba(255,255,255,0.07)]',
  '[--ev-wash-a:rgba(217,119,6,0.18)] dark:[--ev-wash-a:rgba(251,191,36,0.12)]',
  '[--ev-wash-b:rgba(15,94,86,0.12)] dark:[--ev-wash-b:rgba(45,212,191,0.1)]',
  '[--ev-arc-a:#d97706] dark:[--ev-arc-a:#fbbf24]',
  '[--ev-arc-b:#0f5e56] dark:[--ev-arc-b:#34d399]',
  '[--ev-orb:#d97706] dark:[--ev-orb:#fbbf24]',
  '[--ev-ring:#ffffff] dark:[--ev-ring:#0d1117]',
  '[--ev-glow:rgba(217,119,6,0.45)] dark:[--ev-glow:rgba(251,191,36,0.45)]',
  '[--ev-teal-a:#0f6f66] dark:[--ev-teal-a:#2dd4bf]',
  '[--ev-teal-b:#5aa89f] dark:[--ev-teal-b:#139a8c]',
  '[--ev-gold-a:#c2620a] dark:[--ev-gold-a:#fbbf24]',
  '[--ev-gold-b:#e3a366] dark:[--ev-gold-b:#b8860b]',
  '[--ev-pill-bg:#d8ebe7] dark:[--ev-pill-bg:rgba(45,212,191,0.16)]',
  '[--ev-pill-fg:#0f5e56] dark:[--ev-pill-fg:#2dd4bf]'
].join(' ');

export const EVENDAY_INK = 'var(--ev-ink)';
export const EVENDAY_INK_SECONDARY = 'var(--ev-ink2)';
export const EVENDAY_PAPER = 'var(--ev-paper)';
export const EVENDAY_EDGE = 'var(--ev-edge)';
export const EVENDAY_DOT = 'var(--ev-dot)';
export const EVENDAY_WASH =
  'radial-gradient(ellipse 70% 90% at 85% 0%, var(--ev-wash-a) 0%, transparent 70%), ' +
  'radial-gradient(ellipse 60% 80% at 20% 0%, var(--ev-wash-b) 0%, transparent 70%)';

const SURFACE = 'var(--ev-surface)';
const LINE = 'var(--ev-line)';

const CX = 60;
const CY = 60;
const R = 48;

/* Point on the semicircle at `fraction` (0 = left end, 1 = right end) */
function arcPoint(fraction: number): { x: number; y: number } {
  const angle = Math.PI * fraction;
  return { x: CX - R * Math.cos(angle), y: CY - R * Math.sin(angle) };
}

/* Semicircular "SunArc" gauge: marigold-to-teal arc, pale track, glowing sun orb at the tip,
   optional horizon baseline with ticks. Gradient ids are per-instance (card + modal coexist). */
export function SunArc({
  fraction,
  className,
  horizon = false
}: {
  fraction: number;
  className?: string;
  horizon?: boolean;
}): React.JSX.Element {
  const uid = useId().replace(/:/g, '');
  const arcId = `${uid}-arc`;
  const glowId = `${uid}-glow`;
  const tip = arcPoint(fraction);
  const start = arcPoint(0);
  const end = arcPoint(1);
  const horizonY = CY + 9;

  return (
    <svg
      viewBox={`0 0 120 ${horizon ? 74 : 66}`}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={arcId}
          gradientUnits="userSpaceOnUse"
          x1={start.x}
          y1="0"
          x2={end.x}
          y2="0"
        >
          <stop offset="0" style={{ stopColor: 'var(--ev-arc-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--ev-arc-b)' }} />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset="0" style={{ stopColor: 'var(--ev-glow)' }} />
          <stop offset="1" style={{ stopColor: 'var(--ev-glow)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {horizon && (
        <g style={{ stroke: 'var(--ev-tick)' }} strokeLinecap="round">
          <line x1={start.x - 6} y1={horizonY} x2={end.x + 6} y2={horizonY} strokeWidth="2" />
          {[start.x, CX, end.x].map((x) => (
            <line key={x} x1={x} y1={horizonY - 2} x2={x} y2={horizonY + 3} strokeWidth="1.5" />
          ))}
        </g>
      )}

      <path
        d={`M${start.x} ${start.y} A${R} ${R} 0 0 1 ${end.x} ${end.y}`}
        style={{ stroke: 'var(--ev-track)' }}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d={`M${start.x} ${start.y} A${R} ${R} 0 0 1 ${tip.x} ${tip.y}`}
        stroke={`url(#${arcId})`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx={tip.x} cy={tip.y} r="15" fill={`url(#${glowId})`} />
      <circle
        cx={tip.x}
        cy={tip.y}
        r="6.5"
        style={{ fill: 'var(--ev-orb)', stroke: 'var(--ev-ring)' }}
        strokeWidth="2.5"
      />
    </svg>
  );
}

/* Relative daily spend (0–100) for the pace mock, shaped after the v3 reference;
   days above TARGET read as "over". */
const PACE = [2, 100, 55, 16, 1, 85, 1, 82, 19, 5, 27, 36, 17, 20] as const;
const TARGET = 63;

function barBackground(value: number): string {
  const [from, to] =
    value > TARGET ? ['--ev-gold-a', '--ev-gold-b'] : ['--ev-teal-a', '--ev-teal-b'];
  return `linear-gradient(to bottom, var(${from}), var(${to}))`;
}

/* Static mock of Evenday's Today view — decorative, hidden from assistive tech */
export function MockEvendayToday(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="grid select-none gap-3 sm:grid-cols-2"
      style={{ color: EVENDAY_INK }}
    >
      <div
        className="flex items-center justify-between gap-3 rounded-xl p-3 pr-11 sm:flex-col sm:items-stretch sm:justify-start sm:p-4 sm:pr-4"
        style={{ backgroundColor: SURFACE, border: `1px solid ${LINE}` }}
      >
        <div className="flex flex-col">
          <span className="text-xs" style={{ color: EVENDAY_INK_SECONDARY }}>
            You can spend today
          </span>
          <span className="mt-1 text-3xl font-bold tracking-tight">
            $81<span className="text-xl">.96</span>
          </span>
          <span
            className="mt-2 w-fit rounded-full px-2 py-0.5 text-[11px] font-medium"
            style={{ backgroundColor: 'var(--ev-pill-bg)', color: 'var(--ev-pill-fg)' }}
          >
            Ahead
          </span>
        </div>
        <SunArc
          fraction={0.62}
          horizon
          className="w-28 shrink-0 sm:mx-auto sm:mt-3 sm:w-full sm:max-w-56"
        />
      </div>

      <div
        className="hidden flex-col rounded-xl p-4 sm:flex"
        style={{ backgroundColor: SURFACE, border: `1px solid ${LINE}` }}
      >
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-semibold">Daily spending pace</span>
          <span className="text-[10px]" style={{ color: EVENDAY_INK_SECONDARY }}>
            Last 14 days
          </span>
        </div>
        <div className="relative mt-3 flex h-24 flex-1 items-end gap-1">
          {PACE.map((value, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: `${Math.max(value, 2)}%`, background: barBackground(value) }}
            />
          ))}
          <div
            className="absolute inset-x-0 border-t border-dashed"
            style={{ bottom: `${TARGET}%`, borderColor: EVENDAY_INK }}
          />
          <span
            className="absolute right-0 mb-0.5 text-[10px] font-semibold leading-none"
            style={{ bottom: `${TARGET}%` }}
          >
            Target $74.61
          </span>
        </div>
        <div
          className="mt-1.5 flex justify-between text-[10px]"
          style={{ color: EVENDAY_INK_SECONDARY }}
        >
          <span>Dec 5</span>
          <span>Dec 18</span>
        </div>
        <div
          className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]"
          style={{ color: EVENDAY_INK_SECONDARY }}
        >
          <span className="flex items-center gap-1">
            <span className="w-3 border-t border-dashed" style={{ borderColor: EVENDAY_INK }} />
            Daily target $74.61
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-sm" style={{ background: barBackground(0) }} />
            Under target
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-sm" style={{ background: barBackground(100) }} />
            Over target
          </span>
        </div>
      </div>
    </div>
  );
}
