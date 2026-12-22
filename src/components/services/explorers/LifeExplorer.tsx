"use client";

import { GraduationCap, House, Minus, ShoppingBasket, Users } from "lucide-react";
import { useState } from "react";
import { ExplorerCard } from "./ExplorerCard";

const needs = [
  { id: "daily", icon: ShoppingBasket, label: "Daily costs", colour: "bg-soft" },
  { id: "loans", icon: House, label: "Loans to repay", colour: "bg-[#a3d0a9]" },
  { id: "education", icon: GraduationCap, label: "Children's education", colour: "bg-[#97ca9f]" },
  { id: "parents", icon: Users, label: "Parents' care", colour: "bg-leaf" },
];

export function LifeExplorer() {
  const [chosen, setChosen] = useState(["daily", "loans"]);
  const picked = needs.filter((need) => chosen.includes(need.id));

  const toggle = (id: string) =>
    setChosen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return (
    <ExplorerCard title="What would your family need to cover?">
      <div role="group" aria-label="Choose what applies to you" className="grid gap-2 min-[21.875rem]:grid-cols-2">
        {needs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={chosen.includes(id)}
            onClick={() => toggle(id)}
            className="flex min-h-13.5 items-center gap-2.5 rounded-2xl border border-field bg-white px-3.5 py-2 text-left text-small leading-[1.3] font-semibold text-forest transition-colors duration-200 hover:bg-mint aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white max-xs:gap-1.75 max-xs:px-2.5 max-xs:text-sm"
          >
            <Icon size={19} aria-hidden className="shrink-0" />
            {label}
          </button>
        ))}
      </div>
      <div aria-hidden className="flex flex-col gap-2">
        <div className="flex min-h-14 gap-1.25">
          {picked.map(({ id, icon: Icon, colour }) => (
            <span key={id} className={`flex flex-1 items-center justify-center rounded-[14px] text-forest ${colour}`}>
              <Icon size={22} />
            </span>
          ))}
          {picked.length === 0 && (
            <span className="flex flex-1 items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-leaf text-small text-muted">
              Pick at least one above
            </span>
          )}
        </div>
        <span className="flex min-h-12 items-center gap-2.5 rounded-[14px] bg-mist px-4 py-2.5 text-small">
          <Minus size={18} className="shrink-0 text-action" />
          Take away savings and cover you already have
        </span>
      </div>
      <p>What&apos;s left is roughly the amount of cover to ask about.</p>
    </ExplorerCard>
  );
}
