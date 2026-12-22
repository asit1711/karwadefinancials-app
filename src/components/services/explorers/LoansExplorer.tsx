"use client";

import { useState } from "react";
import { ChoiceBar, Swap } from "./Choice";
import { ExplorerCard } from "./ExplorerCard";

type Length = "shorter" | "longer";

// Widths are drawn to compare the two choices. They are not worked out from a real loan.
const bars = [
  { label: "Each EMI", colour: "bg-action", width: { shorter: "88%", longer: "54%" } },
  { label: "Total interest", colour: "bg-gold", width: { shorter: "34%", longer: "78%" } },
];

export function LoansExplorer() {
  const [length, setLength] = useState<Length>("shorter");

  return (
    <ExplorerCard title="Same loan, two ways to repay">
      <ChoiceBar
        label="Length of the loan"
        value={length}
        onChange={setLength}
        options={[
          { value: "shorter", label: "Shorter" },
          { value: "longer", label: "Longer" },
        ]}
      />
      <div aria-hidden className="flex flex-col gap-4.5">
        {bars.map((bar) => (
          <div key={bar.label} className="flex flex-col gap-2">
            <span className="font-semibold text-forest">{bar.label}</span>
            <span className="h-10 rounded-xl bg-mist">
              <span
                className={`block h-full rounded-xl transition-[width] duration-450 ease-settle ${bar.colour}`}
                style={{ width: bar.width[length] }}
              />
            </span>
          </div>
        ))}
      </div>
      <Swap
        value={length}
        panels={{
          shorter: <p>You pay more each month and less interest overall.</p>,
          longer: <p>Each EMI is smaller, but you pay interest for longer.</p>,
        }}
      />
      <p className="text-sm leading-normal text-muted">Drawn to compare the two, not to scale.</p>
    </ExplorerCard>
  );
}
