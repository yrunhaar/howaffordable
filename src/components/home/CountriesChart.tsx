export interface CountryBar {
  readonly code: string;
  readonly label: string;
  readonly value: number;
}

export interface CountriesChartProps {
  readonly rows: readonly CountryBar[];
  readonly youCode: string;
  readonly youLabel: string;
  readonly fmt: (n: number) => string;
}

/** Years of household income for a typical home, by country; bars draw in, the reader's country in accent. */
export function CountriesChart({ rows, youCode, youLabel, fmt }: CountriesChartProps) {
  const max = Math.max(...rows.map((r) => r.value)) * 1.1;
  return (
    <ul className="grid gap-2.5">
      {rows.map((r, i) => {
        const you = r.code === youCode;
        return (
          <li key={r.code} className="grid grid-cols-[minmax(6.5rem,10rem)_1fr] items-center gap-4">
            <span className={`text-sm ${you ? "font-bold text-fg" : "font-medium text-fg-muted"}`}>
              {r.label}
              {you ? <span className="ml-2 text-accent-text">{youLabel}</span> : null}
            </span>
            <span className="relative flex h-6 items-center bg-surface-sunken">
              <span className={`draw-bar block h-full ${you ? "bg-accent" : "bg-fg-subtle"}`} style={{ width: `${(r.value / max) * 100}%`, ["--i" as string]: Math.min(i, 8) }} />
              <span className="end-label num ml-2 text-sm font-semibold text-fg" style={{ ["--i" as string]: Math.min(i, 8) - 6 }}>{fmt(r.value)}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
