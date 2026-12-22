"use client";

import type { ReactNode } from "react";

type ChoiceBarProps<Value extends string> = {
  label: string;
  options: { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
};

/** A row of buttons where one is always picked. */
export function ChoiceBar<Value extends string>({ label, options, value, onChange }: ChoiceBarProps<Value>) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-full bg-mint p-1.25">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 flex-1 rounded-full text-small font-semibold text-forest transition-colors duration-200 aria-pressed:bg-forest aria-pressed:text-white max-xs:text-[0.8125rem]"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

type SwapProps<Value extends string> = { value: Value; panels: Record<Value, ReactNode> };

/** Shows one panel at a time, but keeps room for the tallest so the page never jumps. */
export function Swap<Value extends string>({ value, panels }: SwapProps<Value>) {
  return (
    <div className="grid grid-cols-1">
      {(Object.keys(panels) as Value[]).map((key) => (
        <div key={key} className={`[grid-area:1/1] ${key === value ? "" : "invisible"}`}>
          {panels[key]}
        </div>
      ))}
    </div>
  );
}
