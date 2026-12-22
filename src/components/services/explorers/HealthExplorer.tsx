"use client";

import { Baby, Heart, User, Users } from "lucide-react";
import { useState } from "react";
import { IconTile } from "@/components/common/IconTile";
import { ChoiceBar, Swap } from "./Choice";
import { ExplorerCard } from "./ExplorerCard";

const people = [
  { icon: User, label: "You" },
  { icon: Heart, label: "Partner" },
  { icon: Baby, label: "Child" },
  { icon: Users, label: "Parent" },
];

const block =
  "flex min-h-16 min-w-0 flex-1 items-center justify-center rounded-2xl bg-soft px-1 py-2 text-center text-small leading-tight font-semibold text-forest";

export function HealthExplorer() {
  const [cover, setCover] = useState<"shared" | "own">("shared");

  return (
    <ExplorerCard title="Two ways to cover a family">
      <ChoiceBar
        label="Type of cover"
        value={cover}
        onChange={setCover}
        options={[
          { value: "shared", label: "Family floater" },
          { value: "own", label: "Individual" },
        ]}
      />
      <ul className="grid grid-cols-4 gap-2 max-xs:gap-1">
        {people.map((person) => (
          <li
            key={person.label}
            className="flex flex-col items-center gap-2 text-small leading-[1.3] font-semibold text-forest max-xs:text-[0.8125rem]"
          >
            <IconTile icon={person.icon} size="lg" />
            {person.label}
          </li>
        ))}
      </ul>
      <Swap
        value={cover}
        panels={{
          shared: (
            <div className="flex flex-col gap-4.5">
              <div className={block}>One amount, shared by everyone</div>
              <p>Anyone in the plan can use it. A big claim leaves less for the others until the policy renews.</p>
            </div>
          ),
          own: (
            <div className="flex flex-col gap-4.5">
              <div className="flex gap-2 max-xs:gap-1.5 max-xs:*:px-0 max-xs:*:text-xs">
                {people.map((person) => (
                  <span key={person.label} className={block}>
                    Own amount
                  </span>
                ))}
              </div>
              <p>One person&apos;s claim doesn&apos;t reduce anyone else&apos;s cover. It often costs more in total.</p>
            </div>
          ),
        }}
      />
    </ExplorerCard>
  );
}
