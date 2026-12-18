/* ── Evenday palette — warm paper, near-black ink, amber sunrise accent ── */
const PAPER = '#fafaf8';
const SURFACE = '#ffffff';
const INK = '#141414';
const INK_SECONDARY = '#5f5f5a';
const LINE = '#e4e4de';
const TRACK = '#bcbcb5';
const AMBER = '#b8761b';
const OCHRE = '#9a5b00';
const TAN = '#c9a97a';
const BLUE = '#7fb2f0';

export const EVENDAY_PAPER = PAPER;
export const EVENDAY_INK = INK;
export const EVENDAY_INK_SECONDARY = INK_SECONDARY;

const CX = 60;
const CY = 60;
const R = 48;

/* Point on the semicircle at `fraction` (0 = left end, 1 = right end) */
function arcPoint(fraction: number): { x: number; y: number } {
  const angle = Math.PI * fraction;
  return { x: CX - R * Math.cos(angle), y: CY - R * Math.sin(angle) };
}

/* Semicircular "SunArc" gauge: grey track, ink arc, amber dot at the tip */
export function SunArc({
  fraction,
  className
}: {
  fraction: number;
  className?: string;
}): React.JSX.Element {
  const tip = arcPoint(fraction);
  const start = arcPoint(0);
  const end = arcPoint(1);

  return (
    <svg viewBox="0 0 120 66" fill="none" aria-hidden="true" className={className}>
      <path
        d={`M${start.x} ${start.y} A${R} ${R} 0 0 1 ${end.x} ${end.y}`}
        stroke={TRACK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d={`M${start.x} ${start.y} A${R} ${R} 0 0 1 ${tip.x} ${tip.y}`}
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx={tip.x} cy={tip.y} r="6.5" fill={AMBER} stroke={PAPER} strokeWidth="2" />
    </svg>
  );
}

/* Relative daily spend (0–100) for the pace mock; target line sits at TARGET */
const PACE = [62, 6, 100, 72, 3, 16, 60, 80, 14, 5, 20, 28, 14, 16] as const;
const TARGET = 68;

function paceColor(value: number): string {
  if (value >= 90) return OCHRE;
  if (value >= 50) return TAN;
  return BLUE;
}

/* Static mock of Evenday's Today view — decorative, hidden from assistive tech */
export function MockEvendayToday(): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="grid select-none gap-3 sm:grid-cols-2"
      style={{ color: INK }}
    >
      <div
        className="flex items-center justify-between gap-3 rounded-xl p-3 pr-11 sm:flex-col sm:items-stretch sm:justify-start sm:p-4 sm:pr-4"
        style={{ backgroundColor: SURFACE, border: `1px solid ${LINE}` }}
      >
        <div className="flex flex-col">
          <span className="text-xs" style={{ color: INK_SECONDARY }}>
            You can spend today
          </span>
          <span className="mt-1 text-3xl font-bold tracking-tight">
            $74<span className="text-xl">.89</span>
          </span>
          <span
            className="mt-2 w-fit rounded-full px-2 py-0.5 text-[11px] font-medium"
            style={{ backgroundColor: '#e6f3ea', color: '#1f6b3a' }}
          >
            Ahead
          </span>
        </div>
        <SunArc
          fraction={0.62}
          className="w-28 shrink-0 sm:mx-auto sm:mt-3 sm:w-full sm:max-w-56"
        />
      </div>

      <div
        className="hidden flex-col rounded-xl p-4 sm:flex"
        style={{ backgroundColor: SURFACE, border: `1px solid ${LINE}` }}
      >
        <span className="text-xs font-semibold">Daily spending pace</span>
        <div className="relative mt-3 flex h-24 flex-1 items-end gap-1">
          {PACE.map((value, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: `${Math.max(value, 3)}%`, backgroundColor: paceColor(value) }}
            />
          ))}
          <div
            className="absolute inset-x-0 border-t border-dashed"
            style={{ bottom: `${TARGET}%`, borderColor: INK }}
          />
        </div>
        <div className="mt-2 flex items-center gap-3 text-[11px]" style={{ color: INK_SECONDARY }}>
          <span className="flex items-center gap-1">
            <span className="w-3 border-t border-dashed" style={{ borderColor: INK }} />
            Daily target
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-sm" style={{ backgroundColor: OCHRE }} />
            Over target
          </span>
        </div>
      </div>
    </div>
  );
}
