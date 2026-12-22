import type { FactId } from "@/data/facts";
import { getFact } from "@/lib/content";
import { Fact } from "./Fact";

const days: { label: string; id: FactId }[] = [
  { label: "Monday to Friday", id: "hoursWeekdays" },
  { label: "Saturday", id: "hoursSaturday" },
  { label: "Sunday", id: "hoursSunday" },
];

export function OpeningHours() {
  return (
    <dl className="border-b border-line">
      {days
        .filter((day) => getFact(day.id).status !== "hidden")
        .map((day) => (
          <div key={day.id} className="flex justify-between gap-5 border-t border-line py-3.5 text-body">
            <dt>{day.label}</dt>
            <dd className="font-semibold text-forest">
              <Fact id={day.id} />
            </dd>
          </div>
        ))}
    </dl>
  );
}
