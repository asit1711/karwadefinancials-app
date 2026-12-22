import Link from "next/link";
import { Fragment } from "react";
import type { FactId } from "@/data/facts";
import { hasContent } from "@/lib/content";
import { Fact } from "./Fact";

const tokens = /(\{\{\w+\}\}|\[[^\]]+\]\([^)]+\))/;

/** Text from src/data, with {{details}} filled in and [links](/like-this) made clickable. */
export function RichText({ text }: { text: string }) {
  if (!hasContent(text)) return null;
  return text.split(tokens).map((part, index) => {
    const fact = /^\{\{(\w+)\}\}$/.exec(part);
    if (fact) return <Fact key={index} id={fact[1] as FactId} />;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <Link key={index} href={link[2]!} className="font-semibold text-action underline underline-offset-4 hover:text-forest">
          {link[1]}
        </Link>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
