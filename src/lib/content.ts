import { facts, type FactId } from "@/data/facts";

const factPattern = /\{\{(\w+)\}\}/g;

export function getFact(id: string) {
  if (!(id in facts)) throw new Error(`Unknown detail "{{${id}}}". Add it to src/data/facts.ts.`);
  return facts[id as FactId];
}

/**
 * False when a text should be left out because a detail in it is hidden.
 * A hidden detail that is a full sentence is simply dropped. Any other hidden
 * detail would leave a broken sentence, so the whole text goes.
 */
export function hasContent(text: string) {
  const rest = text.replace(factPattern, (_, id: string) => {
    const fact = getFact(id);
    if (fact.status !== "hidden") return "x";
    return fact.text.endsWith(".") ? "" : "\0";
  });
  return !rest.includes("\0") && rest.trim() !== "";
}
