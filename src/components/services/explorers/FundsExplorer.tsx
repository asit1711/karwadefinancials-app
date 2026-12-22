"use client";

import { useState } from "react";
import { ChoiceBar, Swap } from "./Choice";
import { ExplorerCard } from "./ExplorerCard";

type Kind = "equity" | "debt" | "hybrid";

const kinds: { value: Kind; label: string; heights: number[]; picture: string; holds: string; moves: string }[] = [
  {
    value: "equity",
    label: "Equity",
    heights: [65, 30, 88, 18, 104, 44, 112, 26, 65],
    picture: "A line with large rises and falls",
    holds: "Mostly shares in companies.",
    moves: "A lot, especially over short periods.",
  },
  {
    value: "debt",
    label: "Debt",
    heights: [65, 60, 70, 61, 72, 63, 69, 60, 65],
    picture: "A line with small rises and falls",
    holds: "Bonds and other lending to companies and governments.",
    moves: "Usually less than shares, but it can still fall.",
  },
  {
    value: "hybrid",
    label: "Hybrid",
    heights: [65, 48, 80, 42, 86, 54, 82, 46, 65],
    picture: "A line with medium rises and falls",
    holds: "A mix of shares and bonds.",
    moves: "Somewhere in between, depending on the mix.",
  },
];

/** Every line starts and ends at the same height, so none of them suggests a return. */
function Wave({ heights, label }: { heights: number[]; label: string }) {
  const step = 304 / (heights.length - 1);
  const path = heights.reduce((line, y, index) => {
    if (index === 0) return `M8 ${y}`;
    const x = 8 + index * step;
    const middle = x - step / 2;
    return `${line}C${middle} ${heights[index - 1]} ${middle} ${y} ${x} ${y}`;
  }, "");
  return (
    <svg role="img" aria-label={label} viewBox="0 0 320 130" className="block w-full">
      <path d="M8 65H312" stroke="#C9DBC9" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" />
      <path d={path} fill="none" strokeWidth="4.5" strokeLinecap="round" className="stroke-action" />
      <circle cx="312" cy={heights.at(-1)} r="7" className="fill-forest" />
    </svg>
  );
}

export function FundsExplorer() {
  const [kind, setKind] = useState<Kind>("equity");

  const panels = Object.fromEntries(
    kinds.map((item) => [
      item.value,
      <div key={item.value} className="flex flex-col gap-3.5">
        <Wave heights={item.heights} label={item.picture} />
        <dl>
          {[
            ["Holds", item.holds],
            ["Can move", item.moves],
          ].map(([term, detail]) => (
            <div key={term} className="flex gap-3.5 border-t border-line py-2.75 leading-[1.45]">
              <dt className="w-23 shrink-0 font-semibold text-forest">{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>,
    ]),
  ) as Record<Kind, React.ReactNode>;

  return (
    <ExplorerCard title="What kind of fund is it?">
      <ChoiceBar label="Type of fund" value={kind} onChange={setKind} options={kinds} />
      <Swap value={kind} panels={panels} />
      <p className="text-sm leading-normal text-muted">
        Drawn to explain the idea. These are not real returns, and every type can lose value.
      </p>
    </ExplorerCard>
  );
}
