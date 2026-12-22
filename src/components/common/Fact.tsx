import type { FactId } from "@/data/facts";
import { getFact } from "@/lib/content";

/** A detail from src/data/facts.ts, marked in gold until the client confirms it. */
export function Fact({ id }: { id: FactId }) {
  const fact = getFact(id);
  if (fact.status === "hidden") return null;
  if (fact.status === "confirmed") return <>{fact.text}</>;
  return <mark className="to-confirm">{fact.text}</mark>;
}
