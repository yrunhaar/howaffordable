"use client";

import { useState } from "react";
import type { HistoryPoint } from "@/lib/home-viz";
import { useWidth } from "./useWidth";

export interface TrendChartProps {
  readonly series: readonly HistoryPoint[];
  readonly panel: readonly HistoryPoint[];
  readonly name: string;
  readonly panelLabel: string;
  readonly youLabel: string;
  /** The reader's own price-to-income ratio, drawn as a reference line. */
  readonly you: number;
  readonly fmt: (n: number) => string;
  readonly ariaLabel: string;
}

const H = 300;
const PAD = { l: 44, r: 112, t: 16, b: 32 };

/** Price-to-income history for the country against the panel average: draw-in lines, end labels, hover crosshair. */
export function TrendChart({ series, panel, name, panelLabel, youLabel, you, fmt, ariaLabel }: TrendChartProps) {
  const [hostRef, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  if (series.length < 2) return null;
  const last = series[series.length - 1];
  const y0 = series[0].year;
  const y1 = series[series.length - 1].year;
  const yMax = Math.ceil(Math.max(...series.map((p) => p.priceToIncome), ...panel.map((p) => p.priceToIncome), you) * 1.08);
  const iw = Math.max(120, width - PAD.l - PAD.r);
  const ih = H - PAD.t - PAD.b;
  const x = (yr: number) => PAD.l + ((yr - y0) / Math.max(1, y1 - y0)) * iw;
  const y = (v: number) => PAD.t + ih - (v / yMax) * ih;
  const path = (pts: readonly HistoryPoint[]) => pts.map((p, i) => `${i ? "L" : "M"}${x(p.year).toFixed(1)},${y(p.priceToIncome).toFixed(1)}`).join(" ");
  const line = path(series);
  const area = `${line} L${x(y1)},${y(0)} L${x(y0)},${y(0)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
    const panelLast = panel[panel.length - 1];
  const h = hover === null ? null : series[hover];
  const hp = h ? panel.find((p) => p.year === h.year) : undefined;
  const years = [y0, Math.round((y0 + y1) / 2), y1];

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const yr = y0 + ((e.clientX - rect.left - PAD.l) / iw) * (y1 - y0);
    let best = 0;
    series.forEach((q, i) => {
      if (Math.abs(q.year - yr) < Math.abs(series[best].year - yr)) best = i;
    });
    setHover(best);
  };

  return (
    <div ref={hostRef} className="relative">
      <svg role="img" aria-label={ariaLabel} width={width} height={H} viewBox={`0 0 ${width} ${H}`} className="block h-auto w-full overflow-visible font-sans" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map((v, i) => (
          <g key={v}>
            <line x1={PAD.l} x2={PAD.l + iw} y1={y(v)} y2={y(v)} className={i === 0 ? "stroke-fg" : "stroke-hairline"} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="num fill-fg-subtle text-[12px] [font-stretch:85%]">{fmt(v)}</text>
          </g>
        ))}
        {years.map((yr, i) => (
          <text key={yr} x={x(yr)} y={H - 8} textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"} className="num fill-fg-subtle text-[12px] [font-stretch:85%]">{yr}</text>
        ))}
        <path d={area} className="draw-area fill-accent opacity-10" />
        {panel.length > 1 ? <path d={path(panel)} pathLength={1} className="draw-line fill-none stroke-fg-subtle [stroke-dasharray:1] [stroke-linecap:round] [stroke-width:2]" /> : null}
        <path d={line} pathLength={1} className="draw-line fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" />
        {you > 0 && you < yMax && Math.abs(you - last.priceToIncome) > yMax * 0.07 ? (
          <g className="end-label" style={{ ["--i" as string]: 1 }}>
            <line x1={PAD.l} x2={PAD.l + iw} y1={y(you)} y2={y(you)} className="stroke-fg-muted [stroke-dasharray:2_4]" />
            <text x={PAD.l + iw + 8} y={y(you) + 4} className="fill-fg text-[13px] font-semibold">{youLabel}</text>
          </g>
        ) : null}
        <g className="end-label">
          <circle cx={x(last.year)} cy={y(last.priceToIncome)} r={4} className="fill-accent" />
          <text x={x(last.year) + 8} y={y(last.priceToIncome) - 8} className="fill-accent text-[13px] font-semibold">{name}</text>
          <text x={x(last.year) + 8} y={y(last.priceToIncome) + 8} className="num fill-fg-muted text-[13px]">{fmt(last.priceToIncome)}</text>
        </g>
        {panelLast ? (
          <g className="end-label" style={{ ["--i" as string]: 2 }}>
            <text x={x(panelLast.year) + 8} y={y(panelLast.priceToIncome) + 4} className="fill-fg-muted text-[12px]">{panelLabel}</text>
          </g>
        ) : null}
        {h ? (
          <g className="pointer-events-none">
            <line x1={x(h.year)} x2={x(h.year)} y1={PAD.t} y2={y(0)} className="stroke-fg" />
            <circle cx={x(h.year)} cy={y(h.priceToIncome)} r={5} className="fill-accent stroke-surface [stroke-width:2]" />
          </g>
        ) : null}
      </svg>
      {h ? (
        <div className="pointer-events-none absolute top-0 grid min-w-[120px] -translate-x-1/2 rounded-[3px] bg-surface-inverse px-2.5 py-2 text-xs text-fg-inverse" style={{ left: Math.min(Math.max(x(h.year), 70), width - 70) }}>
          <strong className="font-semibold">{h.year}</strong>
          <span className="num">{name}: {fmt(h.priceToIncome)}</span>
          {hp ? <span className="num">{panelLabel}: {fmt(hp.priceToIncome)}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
