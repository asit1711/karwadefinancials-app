"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { CarDrawing } from "../CarDrawing";
import { ChoiceBar, Swap } from "./Choice";
import { ExplorerCard } from "./ExplorerCard";

type Cover = "third-party" | "comprehensive";

const situations: { label: string; coveredBy: Cover[] }[] = [
  { label: "Injury to other people", coveredBy: ["third-party", "comprehensive"] },
  { label: "Damage to their property", coveredBy: ["third-party", "comprehensive"] },
  { label: "Damage to your vehicle", coveredBy: ["comprehensive"] },
  { label: "Theft of your vehicle", coveredBy: ["comprehensive"] },
];

export function MotorExplorer() {
  const [cover, setCover] = useState<Cover>("third-party");

  return (
    <ExplorerCard
      title="What does each type cover?"
      above={<CarDrawing className="relative -mb-1.75 ml-7.5 block w-55 max-sm:ml-4.5 max-sm:w-45" />}
    >
      <ChoiceBar
        label="Type of motor cover"
        value={cover}
        onChange={setCover}
        options={[
          { value: "third-party", label: "Third party" },
          { value: "comprehensive", label: "Comprehensive" },
        ]}
      />
      <ul className="border-b border-line">
        {situations.map(({ label, coveredBy }) => {
          const covered = coveredBy.includes(cover);
          const Icon = covered ? Check : X;
          return (
            <li
              key={label}
              className="flex min-h-13 items-center justify-between gap-3.5 border-t border-line leading-[1.35] text-forest"
            >
              {label}
              <span
                className={`flex shrink-0 items-center gap-2.5 text-small font-semibold ${covered ? "text-action" : "text-muted"}`}
              >
                {covered ? "Covered" : "Not covered"}
                <span
                  className={`flex size-7 items-center justify-center rounded-full ${covered ? "bg-action text-white" : "bg-line"}`}
                >
                  <Icon size={16} strokeWidth={3} aria-hidden />
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <Swap
        value={cover}
        panels={{
          "third-party": <p>The law requires at least this much for any vehicle on public roads.</p>,
          comprehensive: (
            <p>This adds cover for your own vehicle. The policy&apos;s limits and exclusions still apply.</p>
          ),
        }}
      />
    </ExplorerCard>
  );
}
