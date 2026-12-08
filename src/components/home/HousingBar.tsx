"use client";

import { useInView } from "@family/ui/motion/useInView";
import { budgetFill } from "@/lib/home-viz";

export interface HousingBarProps {
  readonly price: number;
  readonly budget: number;
  readonly homeLabel: string;
  readonly youLabel: string;
  readonly gapLabel: string;
  readonly depositLabel: string;
}

/** Live result visual: the typical home as a hatched bar, the reader's borrowing power filling it. */
export function HousingBar({ price, budget, homeLabel, youLabel, gapLabel, depositLabel }: HousingBarProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const fill = budgetFill(budget, price);
  return (
    <div ref={ref} className="mt-8">
      <p className="m-0 text-sm font-medium text-fg-muted">{homeLabel}</p>
      <div
        className="relative mt-2 h-[54px] border-[1.5px] border-fg [background:repeating-linear-gradient(-45deg,var(--hairline)_0_2px,transparent_2px_9px)]"
        role="img"
        aria-label={`${homeLabel}. ${youLabel}. ${gapLabel}`}
      >
        <div
          className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-[1100ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
          style={{ width: inView ? `${fill}%` : "0%" }}
        />
        <span className="num absolute right-2.5 top-1/2 -translate-y-1/2 bg-surface px-1.5 py-1 text-sm font-semibold">{gapLabel}</span>
      </div>
      <p className="m-0 mt-2 text-sm font-medium text-accent-text">{youLabel}</p>
      <p className="m-0 mt-1 text-xs text-fg-subtle">{depositLabel}</p>
    </div>
  );
}
