import type { ReactNode } from "react";
import type { Row } from "@/lib/server/stats";

/**
 * Charts for /admin/traffic (ported from CPE), drawn as plain SVG on the server: no chart
 * library, no JavaScript in the browser. Colours come from the colour engine
 * through the .chart-* classes in globals.css.
 */

const SERIES = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

export function Tile({ label, value, icon, delta, tone = "s1" }: { label: string; value: string; icon: ReactNode; delta?: number | null; tone?: (typeof SERIES)[number] }) {
  return (
    <div className={`stat-tile stat-tile--${tone}`}>
      <span className="stat-tile__icon" aria-hidden>{icon}</span>
      <span className="stat-tile__label">{label}</span>
      <span className="stat-tile__value">{value}</span>
      {delta != null && Number.isFinite(delta) && (
        <span className={`stat-tile__delta ${delta > 0 ? "is-up" : delta < 0 ? "is-down" : ""}`}>
          {delta > 0 ? "▲" : delta < 0 ? "▼" : "="} {Math.abs(delta)}%<span className="sr-only"> on the same days before</span>
        </span>
      )}
    </div>
  );
}

/** Visitors (filled area) and pages viewed (line), one point per day. */
export function TrendChart({ days }: { days: { label: string; visitors: number; views: number }[] }) {
  const W = 640;
  const H = 220;
  const pad = { l: 34, r: 30, t: 14, b: 30 };
  const max = Math.max(4, ...days.map((d) => d.views));
  const step = Math.ceil(max / 4);
  const top = step * 4;
  const x = (i: number) => pad.l + (days.length === 1 ? (W - pad.l - pad.r) / 2 : (i * (W - pad.l - pad.r)) / (days.length - 1));
  const y = (v: number) => pad.t + (1 - v / top) * (H - pad.t - pad.b);
  const line = (key: "visitors" | "views") => days.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`).join(" ");
  const area = `${line("visitors")} L${x(days.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  const every = Math.max(1, Math.ceil(days.length / 8));

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Visitors and pages viewed per day">
        {[0, 1, 2, 3, 4].map((g) => (
          <g key={g}>
            <line className="chart-grid" x1={pad.l} x2={W - pad.r} y1={y(g * step)} y2={y(g * step)} />
            <text className="chart-axis" x={pad.l - 8} y={y(g * step) + 4} textAnchor="end">{g * step}</text>
          </g>
        ))}
        <path className="chart-area" d={area} />
        <path className="chart-line chart-line--s1" d={line("visitors")} />
        <path className="chart-line chart-line--s2" d={line("views")} />
        {days.map((d, i) => (
          <g key={d.label}>
            <circle className="chart-dot chart-dot--s1" cx={x(i)} cy={y(d.visitors)} r={3.5}>
              <title>{`${d.label}: ${d.visitors} visitors, ${d.views} pages`}</title>
            </circle>
            {i % every === 0 && (
              <text className="chart-axis" x={x(i)} y={H - 8} textAnchor="middle">{d.label}</text>
            )}
          </g>
        ))}
      </svg>
      <figcaption className="chart-legend">
        <span><i className="chart-key chart-key--s1" /> Visitors</span>
        <span><i className="chart-key chart-key--s2" /> Pages viewed</span>
      </figcaption>
    </figure>
  );
}

/** A ring chart with its legend: where visitors came from, phone or computer. */
export function Donut({ rows, label }: { rows: Row[]; label: string }) {
  const total = rows.reduce((s, r) => s + r.count, 0);
  if (!total) return <p className="muted">No visits counted yet.</p>;
  const top = rows.slice(0, 5);
  const rest = rows.slice(5).reduce((s, r) => s + r.count, 0);
  const parts = rest ? [...top, { label: "Other", count: rest }] : top;
  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" role="img" aria-label={label}>
        <circle className="donut__track" cx="70" cy="70" r={R} />
        {parts.map((p, i) => {
          const len = (p.count / total) * C;
          // Where this slice starts: the length of all the slices before it.
          const start = parts.slice(0, i).reduce((s, q) => s + (q.count / total) * C, 0);
          return (
            <circle
              key={p.label}
              className={`donut__part chart-stroke--${SERIES[i % SERIES.length]}`}
              cx="70"
              cy="70"
              r={R}
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-start}
              transform="rotate(-90 70 70)"
            >
              <title>{`${p.label}: ${p.count}`}</title>
            </circle>
          );
        })}
        <text className="donut__total" x="70" y="68" textAnchor="middle">{total}</text>
        <text className="donut__sub" x="70" y="86" textAnchor="middle">visits</text>
      </svg>
      <ul className="donut__legend">
        {parts.map((p, i) => (
          <li key={p.label}>
            <i className={`chart-key chart-key--${SERIES[i % SERIES.length]}`} />
            <span>{p.label}</span>
            <strong>{Math.round((p.count / total) * 100)}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal bars, longest first, with an optional second figure. */
export function BarList({ rows, extraLabel, tone = "s1", max = 12 }: { rows: Row[]; extraLabel?: string; tone?: (typeof SERIES)[number]; max?: number }) {
  if (!rows.length) return <p className="muted">Nothing counted yet.</p>;
  const peak = Math.max(...rows.map((r) => r.count));
  return (
    <ol className="barlist">
      {rows.slice(0, max).map((r) => (
        <li key={r.label}>
          <span className="barlist__label">{r.label}</span>
          <span className="barlist__track">
            <span className={`barlist__fill chart-fill--${tone}`} style={{ width: r.count ? `${Math.max(3, (r.count / peak) * 100)}%` : 0 }} />
          </span>
          <span className="barlist__value">
            {r.count}
            {extraLabel && r.extra && r.extra !== "-" && <small> · {r.extra}</small>}
          </span>
        </li>
      ))}
    </ol>
  );
}
